const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');
const store = require('../src/store');

let server;
let base;

test.before(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      base = `http://127.0.0.1:${server.address().port}`;
      resolve();
    });
  });
});

test.after(() => server.close());
test.beforeEach(() => store.reset());

const json = (path, opts = {}) =>
  fetch(base + path, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });

test('HU-01: registra una entrega y devuelve 201', async () => {
  const res = await json('/entregas', { method: 'POST', body: { cliente: 'Ana', direccion: 'Cra 5 # 10-20' } });
  assert.strictEqual(res.status, 201);
  assert.strictEqual((await res.json()).estado, 'pendiente');
});

test('HU-01: rechaza datos incompletos con 400', async () => {
  const res = await json('/entregas', { method: 'POST', body: { cliente: 'Ana' } });
  assert.strictEqual(res.status, 400);
});

test('HU-02: filtra por estado', async () => {
  await json('/entregas', { method: 'POST', body: { cliente: 'A', direccion: 'X' } });
  await json('/entregas', { method: 'POST', body: { cliente: 'B', direccion: 'Y' } });
  const lista = await (await json('/entregas?estado=pendiente')).json();
  assert.strictEqual(lista.length, 2);
  assert.strictEqual((await json('/entregas?estado=otro')).status, 400);
});

test('HU-03: calcula la ETA (distancia / velocidad)', async () => {
  await json('/entregas', { method: 'POST', body: { cliente: 'A', direccion: 'X', distancia_km: 15 } });
  const eta = await (await json('/entregas/1/eta')).json();
  assert.strictEqual(eta.minutos_estimados, 30);
  assert.strictEqual((await json('/entregas/99/eta')).status, 404);
});

test('HU-04: no permite entregar sin comprobante', async () => {
  await json('/entregas', { method: 'POST', body: { cliente: 'A', direccion: 'X' } });
  assert.strictEqual((await json('/entregas/1/entregar', { method: 'PATCH', body: {} })).status, 400);
  const ok = await json('/entregas/1/entregar', {
    method: 'PATCH',
    body: { comprobante: { tipo: 'firma', referencia: 'firma-001.png' } },
  });
  assert.strictEqual((await ok.json()).estado, 'entregada');
});

test('HU-05: reporte de cumplimiento', async () => {
  await json('/entregas', { method: 'POST', body: { cliente: 'A', direccion: 'X' } });
  await json('/entregas', { method: 'POST', body: { cliente: 'B', direccion: 'Y' } });
  await json('/entregas/1/entregar', { method: 'PATCH', body: { comprobante: { tipo: 'foto', referencia: 'f.jpg' } } });
  const r = await (await json('/reportes/cumplimiento')).json();
  assert.deepStrictEqual(r, { total: 2, entregadas: 1, pendientes: 1, cumplimiento_porcentaje: 50 });
});

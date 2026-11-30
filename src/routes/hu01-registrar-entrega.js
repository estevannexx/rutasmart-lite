// HU-01: Registrar una entrega.
const { Router } = require('express');
const { entregas, nextId } = require('../store');

const router = Router();

router.post('/entregas', (req, res) => {
  const { cliente, direccion, distancia_km } = req.body || {};

  if (!cliente || !direccion) {
    return res.status(400).json({ error: 'Los campos cliente y direccion son obligatorios.' });
  }

  const distancia = distancia_km === undefined ? 5 : Number(distancia_km);
  if (!Number.isFinite(distancia) || distancia <= 0) {
    return res.status(400).json({ error: 'distancia_km debe ser un número positivo.' });
  }

  const entrega = {
    id: nextId(),
    cliente,
    direccion,
    distancia_km: distancia,
    estado: 'pendiente',
    creada_en: new Date().toISOString(),
  };
  entregas.push(entrega);

  return res.status(201).json(entrega);
});

module.exports = router;

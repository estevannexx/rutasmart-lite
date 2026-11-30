// Almacén en memoria (suficiente para la demostración del taller).
const entregas = [];
let siguienteId = 1;

function nextId() {
  return siguienteId++;
}

function reset() {
  entregas.length = 0;
  siguienteId = 1;
}

module.exports = { entregas, nextId, reset };

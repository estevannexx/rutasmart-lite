const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ servicio: 'RutaSmart-Lite', estado: 'ok' });
});

// Carga automática de cada módulo de rutas (una historia de usuario por archivo).
const rutasDir = path.join(__dirname, 'routes');
if (fs.existsSync(rutasDir)) {
  fs.readdirSync(rutasDir)
    .filter((archivo) => archivo.endsWith('.js'))
    .sort()
    .forEach((archivo) => app.use(require(path.join(rutasDir, archivo))));
}

module.exports = app;

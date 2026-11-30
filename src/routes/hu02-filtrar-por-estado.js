// HU-02: Filtrar entregas por estado.
const { Router } = require('express');
const { entregas } = require('../store');

const router = Router();
const ESTADOS = ['pendiente', 'en_ruta', 'entregada'];

router.get('/entregas', (req, res) => {
  const { estado } = req.query;

  if (estado === undefined) {
    return res.json(entregas);
  }
  if (!ESTADOS.includes(estado)) {
    return res.status(400).json({ error: `Estado inválido. Use: ${ESTADOS.join(', ')}.` });
  }

  return res.json(entregas.filter((e) => e.estado === estado));
});

module.exports = router;

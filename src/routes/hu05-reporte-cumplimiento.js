// HU-05: Reporte de cumplimiento de la flota.
const { Router } = require('express');
const { entregas } = require('../store');

const router = Router();

router.get('/reportes/cumplimiento', (req, res) => {
  const total = entregas.length;
  const entregadas = entregas.filter((e) => e.estado === 'entregada').length;
  const porcentaje = total === 0 ? 0 : Number(((entregadas / total) * 100).toFixed(1));

  return res.json({ total, entregadas, pendientes: total - entregadas, cumplimiento_porcentaje: porcentaje });
});

module.exports = router;

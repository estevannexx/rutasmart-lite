// HU-03: Hora estimada de llegada (ETA) = distancia / velocidad promedio.
const { Router } = require('express');
const { entregas } = require('../store');

const router = Router();
const VELOCIDAD_PROMEDIO_KMH = 30;

router.get('/entregas/:id/eta', (req, res) => {
  const entrega = entregas.find((e) => e.id === Number(req.params.id));
  if (!entrega) {
    return res.status(404).json({ error: 'Entrega no encontrada.' });
  }

  const velocidad = Number(req.query.velocidad_kmh) || VELOCIDAD_PROMEDIO_KMH;
  const minutos = Math.ceil((entrega.distancia_km / velocidad) * 60);
  const eta = new Date(Date.now() + minutos * 60 * 1000);

  return res.json({
    id: entrega.id,
    distancia_km: entrega.distancia_km,
    velocidad_kmh: velocidad,
    minutos_estimados: minutos,
    eta: eta.toISOString(),
  });
});

module.exports = router;

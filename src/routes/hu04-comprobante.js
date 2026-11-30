// HU-04: Registrar comprobante (firma o foto) para marcar la entrega como entregada.
const { Router } = require('express');
const { entregas } = require('../store');

const router = Router();
const TIPOS_COMPROBANTE = ['firma', 'foto'];

router.patch('/entregas/:id/entregar', (req, res) => {
  const entrega = entregas.find((e) => e.id === Number(req.params.id));
  if (!entrega) {
    return res.status(404).json({ error: 'Entrega no encontrada.' });
  }

  const { comprobante } = req.body || {};
  if (!comprobante || !TIPOS_COMPROBANTE.includes(comprobante.tipo) || !comprobante.referencia) {
    return res.status(400).json({
      error: 'Se requiere un comprobante: { tipo: "firma" | "foto", referencia: "..." }.',
    });
  }

  entrega.estado = 'entregada';
  entrega.comprobante = comprobante;
  entrega.entregada_en = new Date().toISOString();

  return res.json(entrega);
});

module.exports = router;

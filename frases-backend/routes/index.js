var express = require('express');
var router = express.Router();

// (opcional) Home
router.get('/', function(req, res, next) {
  res.send('API de frases Motiva Hoy');
});

// 🔹 ARRAY DE FRASES (OBJETOS)
const frases = [
  { id: 1, frase: 'Cree en ti mismo, hoy y siempre.', autor: 'Steve Jobs', fecha: '2004' },
  { id: 2, frase: 'El éxito no se logra con la suerte, sino con trabajo constante y disciplina.', autor: 'Nicolás Gonzalez', fecha: '2022' },
  { id: 3, frase: 'Cada día es una nueva oportunidad para mejorar y avanzar.', autor: 'Henry Ford', fecha: '2023' },
  { id: 4, frase: 'Levántate de la cama porque tu naciste para sobrevivir', autor: 'Gabriel Quezada', fecha: '2025' },
  { id: 5, frase: 'Tu único límite eres tú', autor: 'Thomas Saavedra', fecha: '2003' }
];

// 🔹 GET /frases → TODAS LAS FRASES
router.get('/frases', (req, res) => {
  res.json(frases);
});

// 🔹 GET /frases/:id → FRASE POR ID
router.get('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const fra = frases.find((f) => f.id === id);

  if (fra) {
    res.json(fra);
  } else {
    res.status(404).json({ error: 'frase no encontrada' });
  }
});

module.exports = router; 

//instalamos cors
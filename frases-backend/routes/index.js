var express = require('express');
var router = express.Router();

// Usamos let porque vamos a MODIFICAR este array
let frases = [
  { id: 1, frase: 'Cree en ti mismo, incluso cuando nadie más lo haga.', autor: 'Steve Jobs', fecha: '2004' },
  { id: 2, frase: 'El éxito no se logra con la suerte, sino con trabajo constante y disciplina.', autor: 'Nicolás González', fecha: '2022' },
  { id: 3, frase: 'Cada día es una nueva oportunidad para mejorar y avanzar.', autor: 'Henry Ford', fecha: '2023' },
  { id: 4, frase: 'Levántate de la cama porque tú naciste para sobrevivir.', autor: 'Gabriel Quezada', fecha: '2025' },
  { id: 5, frase: 'Tu único límite eres tú.', autor: 'Thomas Saavedra', fecha: '2003' }
];

// Home simple (opcional)
router.get('/', (req, res) => {
  res.send('API de frases Motiva Hoy');
});

// ✅ GET /frases → todas las frases
router.get('/frases', (req, res) => {
  res.json(frases);
});

// ✅ GET /frases/:id → una frase por id
router.get('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const fra = frases.find(f => f.id === id);

  if (fra) {
    res.json(fra);
  } else {
    res.status(404).json({ error: 'frase no encontrada' });
  }
});

// ✅ POST /frases → crear nueva frase
router.post('/frases', (req, res) => {
  const { frase, autor, fecha } = req.body;

  if (!frase || !autor || !fecha) {
    return res.status(400).json({ error: 'frase, autor y fecha son obligatorios' });
  }

  const nuevoId = frases.length > 0 ? Math.max(...frases.map(f => f.id)) + 1 : 1;

  const nuevaFrase = { id: nuevoId, frase, autor, fecha };
  frases.push(nuevaFrase);

  res.status(201).json(nuevaFrase);
});

// ✅ PUT /frases/:id → actualizar una frase
router.put('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { frase, autor, fecha } = req.body;

  const index = frases.findIndex(f => f.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'frase no encontrada' });
  }

  if (frase !== undefined) frases[index].frase = frase;
  if (autor !== undefined) frases[index].autor = autor;
  if (fecha !== undefined) frases[index].fecha = fecha;

  res.json(frases[index]);
});

// ✅ DELETE /frases/:id → eliminar una frase
router.delete('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = frases.findIndex(f => f.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'frase no encontrada' });
  }

  const eliminada = frases.splice(index, 1)[0];
  res.json({ mensaje: 'frase eliminada', frase: eliminada });
});

module.exports = router;

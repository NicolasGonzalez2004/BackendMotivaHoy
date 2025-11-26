var express = require('express');    // Importo Express para crear rutas
var router = express.Router();       // Creo el enrutador (donde defino mis endpoints)


// Array en memoria donde guardo las frases (no hay BD)
let frases = [
  { id: 1, frase: 'Cree en ti mismo, incluso cuando nadie más lo haga.', autor: 'Steve Jobs', fecha: '2004' },
  { id: 2, frase: 'El éxito no se logra con la suerte, sino con trabajo constante y disciplina.', autor: 'Nicolás González', fecha: '2022' },
  { id: 3, frase: 'Cada día es una nueva oportunidad para mejorar y avanzar.', autor: 'Henry Ford', fecha: '2023' },
  { id: 4, frase: 'Levántate de la cama porque tú naciste para sobrevivir.', autor: 'Gabriel Quezada', fecha: '2025' },
  { id: 5, frase: 'Tu único límite eres tú.', autor: 'Thomas Saavedra', fecha: '2003' }
];

// Home simple
router.get('/', (req, res) => {      // GET básico para probar que la API responde
  res.send('API de frases Motiva Hoy');
});

// GET /frases → todas las frases
router.get('/frases', (req, res) => {
  res.json(frases);                  // Envío el array completo en formato JSON
});

// GET /frases/:id → frase por id
router.get('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);       // Convierto el id del URL a número
  const fra = frases.find(f => f.id === id); // Busco la frase por id

  if (fra) {
    res.json(fra);                           // Si existe, la retorno
  } else {
    res.status(404).json({ error: 'frase no encontrada' }); // Error si no existe
  }
});

// POST /frases → crear nueva frase
router.post('/frases', (req, res) => {
  const { frase, autor, fecha } = req.body;  // Obtengo los datos enviados por el cliente

  if (!frase || !autor || !fecha) {          // Validación básica
    return res.status(400).json({ error: 'frase, autor y fecha son obligatorios' });
  }

  const nuevoId = frases.length > 0
    ? Math.max(...frases.map(f => f.id)) + 1 // Genero un id nuevo (el mayor + 1)
    : 1;

  const nuevaFrase = { id: nuevoId, frase, autor, fecha }; // Armo el objeto nuevo
  frases.push(nuevaFrase);                                 // Lo guardo en el array

  res.status(201).json(nuevaFrase);                        // Devuelvo la nueva frase
});

// PUT /frases/:id → actualizar frase
router.put('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);                      // Id desde la URL
  const { frase, autor, fecha } = req.body;                // Datos enviados

  const index = frases.findIndex(f => f.id === id);        // Busco el índice del objeto
  // index = posición en el array; -1 significa "no encontrado"

  if (index === -1) {
    return res.status(404).json({ error: 'frase no encontrada' });
  }

  if (frase !== undefined) frases[index].frase = frase;    // Actualizo solo lo que llega
  if (autor !== undefined) frases[index].autor = autor;    // "undefined" significa que no lo mandaron
  if (fecha !== undefined) frases[index].fecha = fecha;

  res.json(frases[index]);                                 // Devuelvo la frase actualizada
});

// DELETE /frases/:id → eliminar frase
router.delete('/frases/:id', (req, res) => {
  const id = parseInt(req.params.id);                      // Id desde el URL
  const index = frases.findIndex(f => f.id === id);        // Busco el índice

  if (index === -1) {
    return res.status(404).json({ error: 'frase no encontrada' });
  }

  const eliminada = frases.splice(index, 1)[0];            // Elimino 1 elemento en el índice
  res.json({ mensaje: 'frase eliminada', frase: eliminada }); // Muestro cuál eliminé
});

module.exports = router;                                   // Exporto las rutas para usarlas en app.js

// app.js

var express = require('express');
var cors = require('cors');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();          // 👈 primero creamos la app

// Middlewares
app.use(cors());              // 👈 habilitamos CORS
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Rutas
app.use('/', indexRouter);
app.use('/users', usersRouter);

// Exportamos la app para que la use bin/www
module.exports = app;

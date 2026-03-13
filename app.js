
require('dotenv').config();

const express = require('express');
const logger = require('morgan');
const http = require('http'); // Tipo de servidor web

// Instancia de express
const app = express();

// Log para mostrar informacion de peticiones
app.use(logger('dev'));

// Parsear entradas (Ya no necesitas body-parser, Express lo incluye)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Configurar rutas de bienvenida del server
app.get('/', (req, res) => res.status(200).send({ message: 'Bienvenido a la API de Panecitow' }));

// Configurar puerto de escucha (Corregido)
const port = parseInt(process.env.PORT, 10) || 3000;
app.set('port', port);

const server = http.createServer(app);

// Escuchar en el puerto y avisar en consola
server.listen(port, () => {
    console.log(`✅ Servidor Panecitow activo en: http://localhost:${port}`);
});

module.exports = app;
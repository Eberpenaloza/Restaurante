// Ensambla la aplicación Express: archivos públicos, sesión, páginas y API
const express = require('express');
const path = require('path');
const { PUBLIC } = require('./config');
const { wrap, manejadorErrores } = require('./presentacion/middlewares/errores');
const { requiereSesion } = require('./presentacion/middlewares/auth');
const auth = require('./presentacion/controladores/authControlador');
const api = require('./presentacion/rutas/api');

const app = express();
app.use(express.json());

// Públicas (sin sesión): imagen del login, pantalla de login, entrar y salir
app.use('/img', express.static(path.join(PUBLIC, 'img')));
app.get('/login', auth.paginaLogin);
app.post('/login', wrap(auth.login));
app.post('/logout', auth.logout);

// Todo lo que sigue exige sesión iniciada
app.use(requiereSesion);
app.get(['/', '/index.html'], auth.paginaPrincipal);
app.use(express.static(PUBLIC));
app.use('/api', api);

app.use(manejadorErrores);

module.exports = app;

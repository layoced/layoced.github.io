const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const fs = require('fs');
const path = require('path');
const app = express();
const server = http.createServer(app);
const io = new Server(server);

const preguntasPath = path.join(__dirname, 'preguntas.json');
let preguntasData = {};
try {
  preguntasData = JSON.parse(fs.readFileSync(preguntasPath, 'utf8'));
} catch (e) {
  console.error('No se pudo leer preguntas.json', e);
  preguntasData = { facil: [], medio: [], dificil: [] };
}

let resultados = []; // { nombre, puntaje, aciertos, fecha }

io.on('connection', (socket) => {
  console.log('Jugador conectado:', socket.id);

  socket.on('iniciarJuego', ({ nombre, categoria }) => {
    nombre = nombre || 'Anónimo';
    categoria = categoria || 'facil';
    const lista = preguntasData[categoria] || preguntasData['facil'] || [];
    socket.emit('preguntas', lista);
    socket.data.nombre = nombre;
    socket.data.categoria = categoria;
    socket.data.ayudas = { cincuenta: true, pista: true };
    console.log(`Jugador ${nombre} inició en categoría ${categoria}`);
  });

  socket.on('usarAyuda', ({ tipo, preguntaIndice }) => {
    if (!socket.data.ayudas) socket.data.ayudas = { cincuenta: true, pista: true };
    if (tipo === '5050' && socket.data.ayudas.cincuenta) {
      socket.data.ayudas.cincuenta = false;
      socket.emit('ayudaConfirmada', { tipo, preguntaIndice });
    } else if (tipo === 'pista' && socket.data.ayudas.pista) {
      socket.data.ayudas.pista = false;
      socket.emit('ayudaConfirmada', { tipo, preguntaIndice });
    } else {
      socket.emit('ayudaNegada', { tipo, preguntaIndice });
    }
  });

  socket.on('guardarPuntaje', ({ nombre, puntaje, aciertos }) => {
    const jugadorNombre = nombre || socket.data.nombre || 'Anónimo';
    resultados.push({ nombre: jugadorNombre, puntaje: puntaje || 0, aciertos: aciertos || 0, fecha: Date.now() });
    const podio = resultados.slice().sort((a,b) => b.puntaje - a.puntaje || a.fecha - b.fecha);
    io.emit('podioActualizado', podio);
    console.log('Puntaje guardado:', jugadorNombre, puntaje, 'aciertos:', aciertos);
  });

  socket.on('disconnect', () => {
    console.log('Jugador desconectado:', socket.id);
  });
});

app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));

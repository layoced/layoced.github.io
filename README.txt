Desafío Bíblico - Instrucciones rápidas

Estructura:
- server.js            -> servidor Node.js (Express + Socket.io)
- package.json         -> dependencias y script start
- preguntas.json       -> banco de preguntas por categoría (facil, medio, dificil)
- public/              -> archivos públicos (index.html, juego.html, img/, audio/)

Probar localmente:
1) extrae este zip
2) en la carpeta raíz (donde está server.js) ejecuta:
   npm install
   node server.js
3) abre el navegador en http://localhost:3000
4) ingresa nombre y selecciona categoría, luego Comenzar

Editar preguntas:
- Abre preguntas.json y edita las listas dentro de "facil", "medio" y "dificil".
- Cada entrada debe tener: pregunta, opciones (array de 4 strings), correcta (índice 0-3), pista (string opcional), imagen (nombre de archivo en public/img o "" vacío).
- Guarda y recarga el navegador. El servidor lee preguntas.json al inicio; si haces cambios en preguntas.json reinicia node server.js.

Imágenes:
- Coloca ilustraciones en public/img/ (tamaños recomendados: 800x600 o similar). Usa nombres claros como 'belen.svg'.
- En preguntas.json usa el campo "imagen" con el nombre del archivo.

Despliegue GitHub + Railway:
1) inicializa repo git en la carpeta y sube a GitHub
   git init
   git add .
   git commit -m "Desafío Bíblico v1"
   git branch -M main
   git remote add origin <URL_REPO_GITHUB>
   git push -u origin main
2) en Railway: New Project -> Deploy from GitHub -> selecciona repo -> Deploy
3) Railway detectará package.json e instalará dependencias. El app escuchará en process.env.PORT.

Notas:
- El temporizador funciona por pregunta (30s). Si se agota, avanza a la siguiente y cuenta como incorrecta.
- Ayudas: 50/50 y Pista (cada una usable 1 vez por partida).
- Podio: se actualiza cuando un jugador finaliza su partida; muestra puntaje y aciertos.

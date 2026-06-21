// un par de variables para usar en cualquier lado
const mundo = new Mundo(); // este nos controla todo el tema escenas
let imagenFondo; // aca vamos a guardar la foto
let musicaFondo; // aca guardariamos la pista de audio

function preload() {
  // cargamos las imagenes antes de que arranque la movida
  imagenFondo = loadImage('resources/images/digicamfx-original-2026-06-18T22-38-46 Topaz Gigapixel 4x scale.png');

  // aca preparabamos el sonido pero lo deje comentado por ahora
  musicaFondo = loadSound('resources/audios/05. Aphex Twin - I.flac');
}

function setup() {
  // armamos un lienzo lindo de 1024x768
  createCanvas(1024, 768);

  // aca le pasamos todas las escenas al mundo en orden
  // el indice queda asi: 0: comienzo, 1: navegacion, 2: la 1, 3: la 2, 4: la 3, 5: final
  mundo.agregarEscena(new EscenaComienzo());
  mundo.agregarEscena(new EscenaNavegacion());
  mundo.agregarEscena(new Escena01());
  mundo.agregarEscena(new Escena02());
  mundo.agregarEscena(new Escena03());
  mundo.agregarEscena(new EscenaFinal());

  // prendemos motores apuntando a la escena principal
  mundo.cambiarEscena(0);
}

function draw() {
  // en vez de dibujar aca le pasamos la pelota a la escena que este corriendo en este momento
  if (mundo.escenaActual) {
    mundo.escenaActual.draw();
  }
}

function keyTyped() {
  // si la pantalla actual armo algo para cuando teclean letitas, le tiramos el aviso
  if (mundo.escenaActual && typeof mundo.escenaActual.keyTyped === 'function') {
    mundo.escenaActual.keyTyped();
  }
}

function keyPressed() {
  // misma historia para teclas tipo flechitas o esc, miramos si la escena sabe que hacer
  if (mundo.escenaActual && typeof mundo.escenaActual.keyPressed === 'function') {
    mundo.escenaActual.keyPressed();
  }
}

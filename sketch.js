// Variables globales
const mundo = new Mundo();
let imagenFondo;
let musicaFondo;

function preload() {
  // imagen
  imagenFondo = loadImage('resources/images/digicamfx-original-2026-06-18T22-38-46 Topaz Gigapixel 4x scale.png');
  // sonido
  //musicaFondo = loadSound('resources/audios/02 Milk Man.flac');
}

function setup() {
  createCanvas(1024, 768);

  // Inicializar todas las escenas
  // 0: Start, 1: Nav, 2: Scene1, 3: Scene2, 4: Scene3, 5: End
  mundo.agregarEscena(new EscenaComienzo());
  mundo.agregarEscena(new EscenaNavegacion());
  mundo.agregarEscena(new Escena01());
  mundo.agregarEscena(new Escena02());
  mundo.agregarEscena(new Escena03());
  mundo.agregarEscena(new EscenaFinal());

  // iniciar en la pantalla 0
  mundo.cambiarEscena(0);
}

function draw() {
  // delega a la escena actual
  if (mundo.escenaActual) {
    mundo.escenaActual.draw();
  }
}

function keyTyped() {
  if (mundo.escenaActual && typeof mundo.escenaActual.keyTyped === 'function') {
    mundo.escenaActual.keyTyped();
  }
}

function keyPressed() {
  if (mundo.escenaActual && typeof mundo.escenaActual.keyPressed === 'function') {
    mundo.escenaActual.keyPressed();
  }
}

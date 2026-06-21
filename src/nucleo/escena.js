/**
 * Clase base para todas las escenas.
 * Aquí definimos la estructura estándar que tendrá cada pantalla.
 */
class Escena {
    alEntrar() {
    }

    draw() { }
    keyTyped() {
        if (key === ' ') {
            mundo.siguienteEscena();
        }
    }
    keyPressed() {
        if (keyCode === ESCAPE) {
            mundo.cambiarEscena(1);
        }
    }
}

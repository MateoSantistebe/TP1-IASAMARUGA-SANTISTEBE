// molde base para crear cualquier escena
// todas las pantallas van a heredar de aca para tener lo basico armado
class Escena {
    // draw vacio por defecto, lo inicializo en cada escena
    draw() { }

    keyTyped() {
        if (key === ' ') {
            mundo.siguienteEscena(); // si toco space pasamos a la siguiente escena
        }
    }

    keyPressed() {
        if (keyCode === ESCAPE) {
            mundo.cambiarEscena(1); // si toco escape vuelvo al menu principal
        }
    }
}

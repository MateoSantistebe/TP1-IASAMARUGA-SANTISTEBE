class Escena03 extends Escena {

    draw() {
        // color de fondo
        background(240); // color gris

        // texto centrado
        textAlign(CENTER, CENTER);

        // titulo
        fill(0); // color negro
        textSize(24); // tamaño
        text("Escena 03", width / 2, height / 2); // posicion del texto

        // avanza de escena a la escnea final
        textSize(16); // tamaño
        fill(100); // color gris
        text("Presioná ESPACIO para ir a la pantalla Final", width / 2, height - 50); // posicion del texto

        // menu de navegacion
        textSize(12); // tamaño
        fill(150); // color gris
        text("Presioná ESC para volver al menú de escenas", width / 2, height - 30); // posicion del texto
    }
}

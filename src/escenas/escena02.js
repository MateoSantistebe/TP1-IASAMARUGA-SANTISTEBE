class Escena02 extends Escena {

    draw() {
        // fondo de pantalla
        background(240); // color blanco

        // texto centrado
        textAlign(CENTER, CENTER);

        // titulo
        fill(0); // color negro
        textSize(24); // tamaño
        text("Escena 02", width / 2, height / 2); // posicion del texto

        // avabnzar de escena
        textSize(16); // tamaño
        fill(100); // color gris
        text("Presioná ESPACIO para ir a la Escena 03", width / 2, height - 50); // posicion del texto

        // menu de navegacion
        textSize(12); // tamaño
        fill(150); // gris
        text("Presioná ESC para volver al menú de escenas", width / 2, height - 30); // posicion del texto
    }
}

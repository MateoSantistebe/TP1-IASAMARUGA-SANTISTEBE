class Escena01 extends Escena {

    draw() {
        // fondo de pantalla
        background(240); // color blanco

        textAlign(CENTER, CENTER); // texto centrado

        // titulo
        fill(0); // color negro
        textSize(24); // tamaño
        text("Escena 01", width / 2, height / 2); // posicion del titulo

        // avnazar de escena
        textSize(16); // tamaño
        fill(100); // color gris
        text("Presioná ESPACIO para ir a la Escena 02", width / 2, height - 50);

        // menu de navegacion
        textSize(12); // tamaño
        fill(150); // color gris
        text("Presioná ESC para volver al menú de escenas", width / 2, height - 30);
    }
}

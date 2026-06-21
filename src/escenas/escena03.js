class Escena03 extends Escena {


    draw() {
        background(240);

        textAlign(CENTER, CENTER);
        fill(0);
        textSize(24);
        text("Escena 03", width / 2, height / 2);

        textSize(16);
        fill(100);
        text("Presioná ESPACIO para ir a la pantalla Final", width / 2, height - 50);

        textSize(12);
        fill(150);
        text("Presioná ESC para volver al menú de escenas", width / 2, height - 30);
    }
}

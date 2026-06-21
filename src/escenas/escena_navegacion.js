class EscenaNavegacion extends Escena {
    draw() {
        background(255);

        textAlign(CENTER, CENTER);
        fill(0);
        textSize(36);
        text("[ E S C E N A S ]", width / 2, 100);

        textSize(24);
        fill(0);
        text("1 . ESCENA 01", width / 2, height / 2 - 40);
        text("2 . ESCENA 02", width / 2, height / 2 + 10);
        text("3 . ESCENA 03", width / 2, height / 2 + 60);

        fill(80);
        textSize(14);
        text("Presiona 'ESC' para Volver", width / 2, height - 80);
    }

    keyTyped() {
        if (key === '1') mundo.cambiarEscena(2);
        if (key === '2') mundo.cambiarEscena(3);
        if (key === '3') mundo.cambiarEscena(4);
    }

    keyPressed() {
        if (keyCode === ESCAPE) {
            mundo.cambiarEscena(0);
        }
    }
}

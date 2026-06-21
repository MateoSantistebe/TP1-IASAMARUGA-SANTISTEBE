class EscenaFinal extends Escena {
    draw() {
        background(240); // limpia el fondo

        // imagen de fondo
        if (imagenFondo) {
            push();
            tint(255, 150); // Opacidad para que el texto se siga leyendo bien
            image(imagenFondo, 0, 0, width, height);
            pop();
        }

        textAlign(CENTER, CENTER);

        // texto final
        fill(0);
        textSize(32);
        text("F I N", width / 2, height / 2 - 80);

        // volver al menu o al menu de navegacion
        fill(50);
        textSize(18);
        text("ESPACIO para volver al menu principal", width / 2, height / 2 + 80);

        fill(80);
        textSize(14);
        text("ESC para volver al menu de navegacion", width / 2, height / 2 + 120);
    }
}

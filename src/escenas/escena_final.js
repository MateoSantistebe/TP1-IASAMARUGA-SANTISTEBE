class EscenaFinal extends Escena {
    draw() {
        background(240); // limpia el fondo

        textAlign(CENTER, CENTER);

        // texto final
        fill(0);
        textSize(48);
        text("F I N", width / 2, height / 2 - 20);

        textSize(14);
        fill(50);

        // volver al menu o al menu de navegacion
        fill(80);
        textSize(12);
        text("ESPACIO para volver al menu principal", width / 2, height - 80);

        fill(150);
        text("ESC para volver al menu de navegacion", width / 2, height - 50);
    }
}

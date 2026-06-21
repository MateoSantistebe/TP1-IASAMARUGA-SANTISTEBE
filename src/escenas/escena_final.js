class EscenaFinal extends Escena {
    draw() {
        // limpia el fondo de la escena anterior
        background(240);

        // pongo la imagen de fondo
        if (imagenFondo) {
            push();
            tint(255, 150); // opacidad
            image(imagenFondo, 0, 0, width, height); // ocupa todo el canvas
            pop();
        }

        textAlign(CENTER, CENTER); // texto centrado

        // final
        fill(0); // color negro
        textSize(32); // tamaño
        text("F I N", width / 2, height / 2 - 80); // posicion del texto

        //para volver al menu principal
        fill(50); // color gris
        textSize(18); // tamaño
        text("ESPACIO para volver al menu principal", width / 2, height / 2 + 80); // posicion del texto

        //para volver al menu de navegacion
        fill(80); // color gris
        textSize(14); // tamaño
        text("ESC para volver al menu de navegacion", width / 2, height / 2 + 120);
    }
}

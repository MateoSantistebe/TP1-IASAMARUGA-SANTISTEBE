class EscenaNavegacion extends Escena {
    draw() {
        // limpia el fondo de la escena anterior
        background(255);

        // centramos todo
        textAlign(CENTER, CENTER);

        // titulo
        fill(0); // color negro 
        textSize(36); // tamaño
        text("[ E S C E N A S ]", width / 2, 100); // posicion del titulo

        // opciones de escneas
        textSize(24); // tamaño
        fill(0); // color negro 
        textSize(24); // tamaño
        text("1 . ESCENA 01", width / 2, height / 2 - 40); // posicion del texto
        text("2 . ESCENA 02", width / 2, height / 2 + 10); // posicion del texto
        text("3 . ESCENA 03", width / 2, height / 2 + 60); // posicion del texto

        // para volver al menu principal
        fill(80); // color gris
        textSize(14); // tamaño
        text("Presiona 'ESC' para Volver", width / 2, height - 80); // posicion del texto
    }

    keyTyped() {
        // verifica el numero quue tocas para ver a que escena te manda
        if (key === '1') mundo.cambiarEscena(2); // manda a la escena 1
        if (key === '2') mundo.cambiarEscena(3); // manda a la escena 2
        if (key === '3') mundo.cambiarEscena(4); // manda a la escena 3
    }

    keyPressed() {
        // te lleva al menu principal
        if (keyCode === ESCAPE) {
            mundo.cambiarEscena(0); // vuelve al principio
        }
    }
}

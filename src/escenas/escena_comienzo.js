class EscenaComienzo extends Escena {
    draw() {
        // Fondo
        background(255); // Blanco

        // imagen de fondo
        if (imagenFondo) {
            push();
            tint(255, 150); // Opacidad para que el texto se siga leyendo bien
            image(imagenFondo, 0, 0, width, height);
            pop();
        }


        textAlign(CENTER, CENTER); //posicion

        // Titulo de la obra
        fill(0);
        textSize(32);
        text("T R A B A J O S   S E L E C C I O N A D O S", width / 2, height / 2 - 80);

        // info de la aplicacion
        fill(0);
        textSize(14);
        text("Autor: Mateo Santistebe", width / 2, height / 2);

        // navegacion
        fill(50);
        textSize(18);
        text("Presione ESPACIO para comenzar", width / 2, height / 2 + 80);

        fill(80);
        textSize(14);
        text("Presione 'E' para ver el menu de escenas", width / 2, height / 2 + 120);
    }

    keyTyped() {
        if (key === ' ') {
            // reproducir musica
            if (musicaFondo && !musicaFondo.isPlaying()) {
                musicaFondo.loop();
            }
            mundo.cambiarEscena(2);
        } else if (key === 'e' || key === 'E') {
            // reproducir musica
            if (musicaFondo && !musicaFondo.isPlaying()) {
                musicaFondo.loop();
            }
            mundo.cambiarEscena(1);
        }
    }

    keyPressed() {
        // Evitamos que la tecla ESC haga algo en la escena inicial
        // (sobrescribe el comportamiento heredado de la clase Escena)
    }
}

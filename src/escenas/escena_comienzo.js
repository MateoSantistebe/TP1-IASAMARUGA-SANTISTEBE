class EscenaComienzo extends Escena {
    draw() {
        // fondo de pantalla
        background(255); // fondo blanco

        // imagen de fondo
        if (imagenFondo) {
            push();
            tint(255, 150); // opacidad
            image(imagenFondo, 0, 0, width, height); // llamo a la imagen
            pop();
        }


        textAlign(CENTER, CENTER); // texto centrado

        // titulo
        fill(0); // color negro
        textSize(32); //tamaño
        text("T R A B A J O S   S E L E C C I O N A D O S", width / 2, height / 2 - 80); // posicion del titulo

        // info de la obra
        fill(0); // color negro
        textSize(14); // tamaño
        text("Autor: Mateo Santistebe", width / 2, height / 2); // posicion del texto   

        // navegacion
        fill(50); // color gris
        textSize(18); // tamaño
        text("Presione ESPACIO para comenzar", width / 2, height / 2 + 80); // posicion del texto 

        fill(80); // color gris
        textSize(14); // tamaño
        text("Presione 'E' para ver el menu de escenas", width / 2, height / 2 + 120); // posicion del texto 
    }

    keyTyped() {
        if (key === ' ') {
            // si apreto espacio no solo sigue de escena tambien reproduce la muscia de fondo
            if (musicaFondo && !musicaFondo.isPlaying()) {
                musicaFondo.loop(); // loop 
            }
            mundo.cambiarEscena(2); // se mueve de escena
        } else if (key === 'e' || key === 'E') {
            // si apreto la e no solo cambia al menu de navegacion tambien reproduce la muscia de fondo
            if (musicaFondo && !musicaFondo.isPlaying()) {
                musicaFondo.loop(); // loop
            }
            mundo.cambiarEscena(1); // se mueve de escena
        }
    }

    keyPressed() {
        //este keyPressed es para sobreescribir el KeyPressed declarado en escena.js
        // porque si no, puedo ir al menu de navegacion desde la pantalla
        // escena principal (elmenu) con la tecla e y escape, lo cual no es la idea.
    }
}

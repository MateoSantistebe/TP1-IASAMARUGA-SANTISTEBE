// aca arme la clase mundo que maneja todas las escenas
// es el controlador principal de todo el sketch
class Mundo {
    constructor() {
        // aca se guardan todas las escenas que le vayamos agregando
        this.escenas = [];
        // esta es la escena que se ve en el momeento
        this.escenaActual = null;
        // guarda la poscion en la que estamos dentro del arreglo
        this.indiceActual = 0;
    }

    //  escenas nuevas
    // la escena es el objeto que se guarda
    agregarEscena(escena) {
        this.escenas.push(escena); // la mete al final de la lista
        // si no hay ninguna previa, arranca mostrando la primera
        if (this.indiceActual === null || this.escenaActual === null) {
            this.cambiarEscena(0);
        }
    }

    // cambia de escena a otra
    // i es el numero de escena al que va a cambiar
    cambiarEscena(i) {
        if (this.escenas.length == 0) {
            console.error('error: no metiste ninguna escena todavia');
            return;
        }

        if (i >= this.escenas.length || i < 0) {
            console.error(`error: trataste de ir a la escena ${i} pero no existe`);
            return;
        }

        // se actualizan las variables para mostrar la nueva
        this.escenaActual = this.escenas[i];
        this.indiceActual = i;
    }

    // pasa a la siguiente escena directamente
    siguienteEscena() {
        // se le suma uno, y si se pasa del total, vuelve a arrancar desde la cero
        let i = (this.indiceActual + 1) % this.escenas.length;
        this.cambiarEscena(i);
    }
}

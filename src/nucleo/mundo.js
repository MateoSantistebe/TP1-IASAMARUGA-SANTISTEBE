/**
 * Esta clase contiene las escenas y el estado global
 * del mundo que es nuestro programa, el sketch de varias
 * pantallas.
 */
class Mundo {
    constructor() {
        // Lista de escenas a ir agregando.
        this.escenas = [];
        // Escena que se está visualizando en el momento actual.
        this.escenaActual = null;
        // Este es el índice de la escena actual en el array.
        this.indiceActual = 0;
    }

    /**
     * Método para agregar escenas, se encarga de guardarlas
     * en el array.
     * @param {Escena} escena 
     */
    agregarEscena(escena) {
        this.escenas.push(escena);
        if (this.indiceActual === null || this.escenaActual === null) {
            this.cambiarEscena(0);
        }
    }

    /**
     * Este método se usa para cambiar la escena actual por índice.
     * @param {number} i número de escena en la lista de escenas.
     */
    cambiarEscena(i) {
        if (this.escenas.length == 0) {
            console.error('Error: no hay escenas en la lista de escenas');
            return;
        }

        if (i >= this.escenas.length || i < 0) {
            console.error(`Error: la escena ${i} no existe`);
            return;
        }

        this.escenaActual = this.escenas[i];
        this.indiceActual = i;

        // Llamamos a un método de inicialización de la escena cada vez que entramos
        if (typeof this.escenaActual.alEntrar === 'function') {
            this.escenaActual.alEntrar();
        }
    }

    /**
     * Mueve a la escena siguiente en la lista.
     */
    siguienteEscena() {
        let i = (this.indiceActual + 1) % this.escenas.length;
        this.cambiarEscena(i);
    }
}

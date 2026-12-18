const Cola = require("../estructuras/Cola");

// Dos filas FIFO: urgencias y consultas generales. Las urgencias se llaman primero.
class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.consultas = new Cola();
    }

    // El tipo del turno ("Urgencia" o "General") decide a que fila entra.
    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === "General") {
            this.consultas.encolar(turno);
        } else {
            throw new Error(`Tipo de turno desconocido: ${turno.tipo}`);
        }
    }

    // Revisa primero las urgencias. Con la sala vacia devuelve null.
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }
        return this.consultas.desencolar();
    }

    enEspera() {
        return this.urgencias.tamanio() + this.consultas.tamanio();
    }

    hayEsperando() {
        return this.enEspera() > 0;
    }
}

module.exports = Recepcion;

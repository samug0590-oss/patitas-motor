const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato)
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        } else {
            this.cola.siguiente = nuevoNodo
            this.cola = nuevoNodo
        }
        this.tamanio = this.tamanio + 1
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato)
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo
            this.cola = nuevoNodo
        } else {
            nuevoNodo.siguiente = this.cabeza
            this.cabeza = nuevoNodo
        }
        this.tamanio = this.tamanio + 1
    }

    recorrer(callback) {
        let actual = this.cabeza
        while (actual !== null) {
            actual.dato(callback)
            actual = actual.siguiente
        }
    }

    aArreglo() {
        const arregloNuevo = []
        let actual = this.cabeza
        while (actual !== null) {
            arregloNuevo.push(actual.dato)
            actual = actual.siguiente
        }
        return arregloNuevo
    }

    estaVacia() {
        return (this.tamanio === 0)
    }

    obtenerTamanio() {
        return this.tamanio
    }
}

module.exports = ListaEnlazada;
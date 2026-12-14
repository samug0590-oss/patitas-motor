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
            callback(actual.dato)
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

    buscar(condicion) {
        let actual = this.cabeza
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato
            } else {
                actual = actual.siguiente
            }
        }
        return null
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato)
                nuevoNodo.siguiente = actual.siguiente
                actual.siguiente = nuevoNodo
                this.tamanio++;
                if (actual === this.cola) {
                    this.cola = nuevoNodo
                }
                return true
            } else {
                actual = actual.siguiente
            }
        }
        return false
    }

    eliminar(condicion) {
        let actual = this.cabeza
        let anterior = null
        while (actual !== null) {
            if (condicion(actual.dato && actual === this.cabeza && this.tamanio === 1)) {
                this.cabeza = null
                this.cola = null
                this.tamanio--;
                return actual.dato
            } else if (condicion(actual.dato && actual === this.cabeza)) {
                this.cabeza = actual.siguiente
                this.tamanio--;
                return actual.dato
            } else if (condicion(actual.dato) && actual === this.cola) {
                this.cola = anterior
                anterior.siguiente = null
                this.tamanio--;
                return actual.dato
            } else {
                anterior = actual
                actual = actual.siguiente
            }
        }
        return null
    }
}

module.exports = ListaEnlazada;
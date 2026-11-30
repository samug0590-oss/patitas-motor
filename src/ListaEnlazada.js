const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null
        this.cola = null
        this.tamanio = 0
    }

    agregarAlFinal(dato) {
        new Nodo(dato)
        if (this.cabeza === null) {
            this.cabeza = Nodo.dato
            this.cola = Nodo.dato
        } else {
            this.dato.siguiente = Nodo.dato
            this.cola = Nodo.dato
        }
        this.tamanio = this.tamanio + 1
    }

    agregarAlInicio(dato) {
        new Nodo(dato)
        if (this.cabeza === null) {
            this.cabeza = Nodo.dato
            this.cola = Nodo.dato
        } else {
            this.dato.siguiente = Nodo.dato.cabeza
            this.dato.cabeza = Nodo(dato) 
        }
    }
}

module.exports = ListaEnlazada;
const Nodo = require("./Nodo");

// Pila LIFO: lo ultimo que entra es lo primero que sale. Con nodos y una
// referencia al tope, apilar y desapilar cuestan O(1).
class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.tope;
        this.tope = nuevoNodo;
        this.cantidad = this.cantidad + 1;
    }

    // Devuelve null si la pila esta vacia (tolera la peticion).
    desapilar() {
        if (this.tope === null) {
            return null;
        }
        const nodo = this.tope;
        this.tope = nodo.siguiente;
        this.cantidad = this.cantidad - 1;
        return nodo.dato;
    }

    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    // Util para pruebas: del tope hacia el fondo. O(n).
    aArreglo() {
        const arreglo = [];
        let actual = this.tope;
        while (actual !== null) {
            arreglo.push(actual.dato);
            actual = actual.siguiente;
        }
        return arreglo;
    }
}

module.exports = Pila;

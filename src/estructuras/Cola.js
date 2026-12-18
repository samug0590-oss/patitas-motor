const Nodo = require("./Nodo");

// Cola FIFO: por el frente sale el mas antiguo y por el final entra el nuevo.
class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // O(1)
    encolar(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.final === null) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }
        this.cantidad = this.cantidad + 1;
    }

    // O(1). Devuelve null si la cola esta vacia.
    desencolar() {
        if (this.frente === null) {
            return null;
        }
        const nodo = this.frente;
        this.frente = nodo.siguiente;
        if (this.frente === null) {
            this.final = null;
        }
        this.cantidad = this.cantidad - 1;
        return nodo.dato;
    }

    // O(1). Mira el frente sin sacarlo.
    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    // Util para pruebas: del frente al final. O(n).
    aArreglo() {
        const arreglo = [];
        let actual = this.frente;
        while (actual !== null) {
            arreglo.push(actual.dato);
            actual = actual.siguiente;
        }
        return arreglo;
    }
}

module.exports = Cola;

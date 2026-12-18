const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // ===== MiniReto 2: insercion en los extremos y recorrido =====

    // O(1): no hay ciclos, la cola se conoce de antemano.
    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }
        this.tamanio = this.tamanio + 1;
    }

    // O(1): el nodo nuevo apunta a la cabeza actual y despues pasa a ser la cabeza.
    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }
        this.tamanio = this.tamanio + 1;
    }

    // O(n): el callback recibe el dato de cada nodo.
    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // O(n) en tiempo y O(n) en espacio (crea un arreglo nuevo).
    aArreglo() {
        const arreglo = [];
        this.recorrer((dato) => {
            arreglo.push(dato);
        });
        return arreglo;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    // ===== MiniReto 3: buscar, insertar en medio y eliminar =====

    // Devuelve el primer dato que cumple la condicion, o null. O(n) en el peor caso.
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }
        return null;
    }

    // Inserta despues del primer dato que cumple la condicion.
    // Devuelve true si inserto y false si no encontro la referencia.
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);
                // Primero se conserva el resto de la cadena...
                nuevoNodo.siguiente = actual.siguiente;
                // ...y despues se cambia el enlace del anterior.
                actual.siguiente = nuevoNodo;
                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }
                this.tamanio = this.tamanio + 1;
                return true;
            }
            actual = actual.siguiente;
        }
        return false;
    }

    // Elimina el primer dato que cumple la condicion y lo devuelve; null si no existe.
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return this._quitar(anterior, actual);
            }
            anterior = actual;
            actual = actual.siguiente;
        }
        return null;
    }

    // Desconecta "actual" de la cadena. "anterior" es null cuando actual es la cabeza.
    _quitar(anterior, actual) {
        if (anterior === null) {
            // Era la cabeza: se adelanta la referencia.
            this.cabeza = actual.siguiente;
            if (this.cabeza === null) {
                // Era el unico nodo: ambos extremos quedan vacios.
                this.cola = null;
            }
        } else {
            // Era del medio o la cola: el anterior salta al sucesor.
            anterior.siguiente = actual.siguiente;
            if (actual === this.cola) {
                // Era la cola: el anterior es la nueva cola y su siguiente ya es null.
                this.cola = anterior;
            }
        }
        actual.siguiente = null;
        this.tamanio = this.tamanio - 1;
        return actual.dato;
    }

    // ===== MiniReto 7: operaciones por posicion (las usa el Editor para deshacer) =====

    // Devuelve la posicion (desde 0) del primer dato que cumple la condicion, o -1.
    indiceDe(condicion) {
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return indice;
            }
            actual = actual.siguiente;
            indice = indice + 1;
        }
        return -1;
    }

    // Inserta para que el dato quede en la posicion indicada (0 a tamanio). true/false.
    insertarEn(indice, dato) {
        if (indice < 0 || indice > this.tamanio) {
            return false;
        }
        if (indice === 0) {
            this.agregarAlInicio(dato);
            return true;
        }
        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return true;
        }
        let anterior = this.cabeza;
        for (let i = 0; i < indice - 1; i++) {
            anterior = anterior.siguiente;
        }
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevoNodo;
        this.tamanio = this.tamanio + 1;
        return true;
    }

    // Elimina el dato de la posicion indicada y lo devuelve; null si no existe.
    eliminarEn(indice) {
        if (indice < 0 || indice >= this.tamanio) {
            return null;
        }
        let anterior = null;
        let actual = this.cabeza;
        for (let i = 0; i < indice; i++) {
            anterior = actual;
            actual = actual.siguiente;
        }
        return this._quitar(anterior, actual);
    }


}

module.exports = ListaEnlazada;

const Pila = require("../estructuras/Pila");

function describir(accion) {
    const atencion = typeof accion.atencion === "string" ? accion.atencion : accion.atencion.motivo;
    return `${accion.tipo} ${atencion} (${accion.mascota}, pos ${accion.posicion})`;
}

// Deshacer y rehacer sobre un RegistroClinico con dos pilas (LIFO).
// Cada accion guarda que cambio, en que mascota y en que posicion.
class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        const posicion = this.registro.obtenerHistorial(mascota).obtenerTamanio() - 1;
        this._guardarAccion({ tipo: "agregar", mascota, atencion, posicion });
    }

    // Elimina la primera atencion de la mascota que cumple la condicion. Devuelve la
    // atencion eliminada o null si no existe (en ese caso no se guarda ninguna accion).
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }
        const posicion = historial.indiceDe(condicion);
        if (posicion === -1) {
            return null;
        }
        const atencion = historial.eliminarEn(posicion);
        this._guardarAccion({ tipo: "eliminar", mascota, atencion, posicion });
        return atencion;
    }

    // Revierte la ultima accion. Con la pila vacia devuelve false y no hace nada.
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) {
            return false;
        }
        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (accion.tipo === "agregar") {
            historial.eliminarEn(accion.posicion);
        } else {
            // La atencion vuelve exactamente al lugar que ocupaba.
            historial.insertarEn(accion.posicion, accion.atencion);
        }
        this.pilaRehacer.apilar(accion);
        return true;
    }

    // Aplica otra vez la ultima accion deshecha. Con la pila vacia devuelve false.
    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) {
            return false;
        }
        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (accion.tipo === "agregar") {
            historial.insertarEn(accion.posicion, accion.atencion);
        } else {
            historial.eliminarEn(accion.posicion);
        }
        this.pilaDeshacer.apilar(accion);
        return true;
    }

    // Una accion nueva vacia la pila de rehacer.
    _guardarAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer = new Pila();
    }

    // Contenido de las dos pilas, del tope al fondo (para pruebas y trazas).
    estadoPilas() {
        return {
            deshacer: this.pilaDeshacer.aArreglo().map(describir),
            rehacer: this.pilaRehacer.aArreglo().map(describir)
        };
    }
}

module.exports = Editor;

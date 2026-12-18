const ListaEnlazada = require("../estructuras/ListaEnlazada");

// Quita tildes y pasa a minusculas, para comparar textos sin depender de como se escribieron.
function sinTildes(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function esVacunacion(atencion) {
    return sinTildes(atencion.motivo).includes("vacunacion");
}

// Las fechas vienen como "dd/mm". Se vuelven comparables como mes * 100 + dia.
function fechaComparable(fecha) {
    const [dia, mes] = fecha.split("/").map(Number);
    return mes * 100 + dia;
}

// Un Map cuya clave es la mascota y cuyo valor es su propia ListaEnlazada.
class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    // Crea el historial la primera vez que se registra la mascota y agrega al final.
    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.has(mascota) ? this.historiales.get(mascota) : null;
    }

    mascotas() {
        return [...this.historiales.keys()];
    }

    cantidadAtenciones(mascota) {
        const historial = this.obtenerHistorial(mascota);
        return historial === null ? 0 : historial.obtenerTamanio();
    }

    // Suma el costo de todas las atenciones, incluidas las de costo 0.
    costoTotal(mascota) {
        const historial = this.obtenerHistorial(mascota);
        let total = 0;
        if (historial !== null) {
            historial.recorrer((atencion) => {
                total = total + atencion.costo;
            });
        }
        return total;
    }

    // Recorre el historial guardando la referencia a la vacunacion mas reciente (por fecha,
    // no por posicion) y despues usa buscar con una condicion que identifica esa atencion.
    ultimaVacunacion(mascota) {
        const historial = this.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }
        let masReciente = null;
        historial.recorrer((atencion) => {
            if (esVacunacion(atencion)) {
                if (masReciente === null || fechaComparable(atencion.fecha) >= fechaComparable(masReciente.fecha)) {
                    masReciente = atencion;
                }
            }
        });
        if (masReciente === null) {
            return null;
        }
        return historial.buscar((atencion) => atencion === masReciente);
    }
}

RegistroClinico.esVacunacion = esVacunacion;
RegistroClinico.fechaComparable = fechaComparable;

module.exports = RegistroClinico;

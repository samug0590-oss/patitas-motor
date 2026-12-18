const RegistroClinico = require("./dominio/RegistroClinico");
const atenciones = require("./dominio/atenciones");
const { formatoPesos } = require("./formato");

const ANCHO_LINEA = 62;

// Carga las atenciones en un RegistroClinico (una lista enlazada por mascota).
function cargarRegistro(filas = atenciones) {
    const registro = new RegistroClinico();
    for (const fila of filas) {
        registro.registrarAtencion(fila.mascota, {
            fecha: fila.fecha,
            motivo: fila.motivo,
            veterinario: fila.veterinario,
            costo: fila.costo
        });
    }
    return registro;
}

function textoUltimaVacunacion(registro, mascota) {
    const vacuna = registro.ultimaVacunacion(mascota);
    return vacuna === null ? "sin registro" : `${vacuna.fecha} - ${vacuna.motivo}`;
}

// Historial cronologico de una mascota, con cantidad, costo total y ultima vacunacion.
function imprimirHistorial(registro, mascota, escribir = console.log) {
    escribir("=".repeat(ANCHO_LINEA));
    escribir(`HISTORIAL DE ${mascota.toUpperCase()}`);
    escribir("=".repeat(ANCHO_LINEA));
    const historial = registro.obtenerHistorial(mascota);
    if (historial === null || historial.estaVacia()) {
        escribir("Sin atenciones registradas");
    } else {
        historial.recorrer((a) => {
            escribir(
                `${a.fecha.padEnd(7)}${a.motivo.padEnd(28)}${a.veterinario.padEnd(11)}${formatoPesos(a.costo).padStart(12)}`
            );
        });
    }
    escribir("-".repeat(ANCHO_LINEA));
    escribir(`Atenciones:          ${registro.cantidadAtenciones(mascota)}`);
    escribir(`Costo total:         ${formatoPesos(registro.costoTotal(mascota))}`);
    escribir(`Ultima vacunacion:   ${textoUltimaVacunacion(registro, mascota)}`);
}

function imprimirResumen(registro, escribir = console.log) {
    escribir("=".repeat(ANCHO_LINEA));
    escribir("RESUMEN DE LA MUESTRA");
    escribir("=".repeat(ANCHO_LINEA));
    escribir(`${"Mascota".padEnd(12)}${"Atenciones".padStart(11)}${"Costo total".padStart(16)}  Ultima vacunacion`);
    for (const mascota of registro.mascotas()) {
        escribir(
            `${mascota.padEnd(12)}${String(registro.cantidadAtenciones(mascota)).padStart(11)}` +
            `${formatoPesos(registro.costoTotal(mascota)).padStart(16)}  ${textoUltimaVacunacion(registro, mascota)}`
        );
    }
}

function imprimirReporte(registro, escribir = console.log) {
    for (const mascota of registro.mascotas()) {
        imprimirHistorial(registro, mascota, escribir);
        escribir("");
    }
    imprimirResumen(registro, escribir);
}

if (require.main === module) {
    imprimirReporte(cargarRegistro());
}

module.exports = { cargarRegistro, imprimirHistorial, imprimirResumen, imprimirReporte };

const Recepcion = require("./dominio/Recepcion");
const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");

const DURACION_ATENCION = 20;

// Llegadas del sabado (horas y tipos de la guia). Los tutores y motivos son supuestos:
// reemplazalos por los de la tabla de Moodle si son distintos.
const LLEGADAS = [
    { mascota: "Toby", tutor: "Tutor de Toby", llegada: "08:00", tipo: "General", motivo: "Control general" },
    { mascota: "Max", tutor: "Tutor de Max", llegada: "08:05", tipo: "General", motivo: "Vacunacion anual" },
    { mascota: "Luna", tutor: "Tutor de Luna", llegada: "08:10", tipo: "Urgencia", motivo: "Intoxicacion" },
    { mascota: "Simon", tutor: "Tutor de Simon", llegada: "08:20", tipo: "General", motivo: "Control de peso" },
    { mascota: "Kira", tutor: "Tutor de Kira", llegada: "08:25", tipo: "Urgencia", motivo: "Herida en una pata" },
    { mascota: "Nala", tutor: "Tutor de Nala", llegada: "08:40", tipo: "General", motivo: "Limpieza dental" },
    { mascota: "Rocky", tutor: "Tutor de Rocky", llegada: "09:00", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}

function aHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

// Simula un consultorio con atenciones de "duracion" minutos. Cuando el consultorio se libera,
// se incorpora a quienes llegaron hasta ese instante (incluida esa misma hora) y se llama al
// siguiente: primero las urgencias, y dentro de cada tipo por orden de llegada. Si nadie espera,
// el reloj avanza hasta la proxima llegada.
function simular(llegadas, duracion = DURACION_ATENCION) {
    const pendientes = [...llegadas].sort((a, b) => aMinutos(a.llegada) - aMinutos(b.llegada));
    const recepcion = new Recepcion();
    const resultados = [];
    let indice = 0;
    let reloj = pendientes.length > 0 ? aMinutos(pendientes[0].llegada) : 0;

    while (indice < pendientes.length || recepcion.hayEsperando()) {
        while (indice < pendientes.length && aMinutos(pendientes[indice].llegada) <= reloj) {
            recepcion.registrarLlegada(pendientes[indice]);
            indice = indice + 1;
        }
        if (!recepcion.hayEsperando()) {
            reloj = aMinutos(pendientes[indice].llegada);
            continue;
        }
        const turno = recepcion.llamarSiguiente();
        resultados.push({
            orden: resultados.length + 1,
            mascota: turno.mascota,
            tutor: turno.tutor,
            motivo: turno.motivo,
            tipo: turno.tipo,
            llegada: turno.llegada,
            inicio: aHora(reloj),
            espera: reloj - aMinutos(turno.llegada)
        });
        reloj = reloj + duracion;
    }
    return resultados;
}

// Promedio de espera y cantidad de personas con cero minutos de espera, por tipo.
function estadisticasPorTipo(resultados, tipo) {
    const grupo = resultados.filter((r) => r.tipo === tipo);
    if (grupo.length === 0) {
        return { cantidad: 0, promedio: null, sinEspera: 0 };
    }
    let suma = 0;
    let sinEspera = 0;
    for (const r of grupo) {
        suma = suma + r.espera;
        if (r.espera === 0) {
            sinEspera = sinEspera + 1;
        }
    }
    return { cantidad: grupo.length, promedio: suma / grupo.length, sinEspera };
}

function imprimirReporteDeEsperas(resultados, escribir = console.log) {
    escribir(
        `${"#".padEnd(3)}${"Mascota".padEnd(9)}${"Tipo".padEnd(10)}${"Llegada".padEnd(9)}${"Inicio".padEnd(8)}Espera`
    );
    for (const r of resultados) {
        escribir(
            `${String(r.orden).padEnd(3)}${r.mascota.padEnd(9)}${r.tipo.padEnd(10)}${r.llegada.padEnd(9)}${r.inicio.padEnd(8)}${r.espera} min`
        );
    }
    for (const tipo of ["Urgencia", "General"]) {
        const e = estadisticasPorTipo(resultados, tipo);
        if (e.cantidad === 0) {
            escribir(`${tipo}: sin turnos`);
        } else {
            escribir(
                `${tipo}: espera promedio ${e.promedio.toFixed(2)} min (${e.cantidad} turnos, ${e.sinEspera} sin espera)`
            );
        }
    }
}

// MiniReto 8: cada atencion terminada pasa por el Editor. La de Kira se registra primero en la
// mascota equivocada (Luna), se deshace ese cambio y se vuelve a registrar en la correcta.
function registrarAtenciones(resultados, editor, escribir = console.log, fecha = "21/06") {
    for (const r of resultados) {
        const atencion = { fecha, motivo: r.motivo, veterinario: "Dra. Rios", costo: r.tipo === "Urgencia" ? 150000 : 60000 };
        if (r.mascota === "Kira") {
            editor.agregar("Luna", atencion);
            escribir("  Error: la atencion de Kira se registro en Luna. Se deshace el cambio.");
            editor.deshacer();
        }
        editor.agregar(r.mascota, atencion);
    }
}

function imprimirHistoriales(registro, escribir = console.log) {
    for (const mascota of registro.mascotas()) {
        const motivos = registro.obtenerHistorial(mascota).aArreglo().map((a) => `${a.fecha} ${a.motivo}`);
        escribir(`${mascota.padEnd(7)} (${motivos.length}): ${motivos.join(", ")}`);
    }
}

function totalAtenciones(registro) {
    let total = 0;
    for (const mascota of registro.mascotas()) {
        total = total + registro.cantidadAtenciones(mascota);
    }
    return total;
}

if (require.main === module) {
    console.log("=== SIMULACION DE LA MANANA DEL SABADO ===");
    const resultados = simular(LLEGADAS);
    imprimirReporteDeEsperas(resultados);
    console.log("\n=== REGISTRO DE LAS ATENCIONES (con correccion) ===");
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    registrarAtenciones(resultados, editor);

    console.log("\n=== HISTORIALES ACTUALIZADOS ===");
    imprimirHistoriales(registro);
    console.log(`Total de atenciones registradas: ${totalAtenciones(registro)}`);

    console.log("\n=== SALA VACIA ===");
    const recepcion = new Recepcion();
    const siguiente = recepcion.llamarSiguiente();
    console.log(siguiente === null ? "No hay turnos en espera." : `Siguiente: ${siguiente.mascota}`);
}

module.exports = {
    LLEGADAS,
    DURACION_ATENCION,
    aMinutos,
    aHora,
    simular,
    estadisticasPorTipo,
    imprimirReporteDeEsperas
};

Object.assign(module.exports, { registrarAtenciones, imprimirHistoriales, totalAtenciones });

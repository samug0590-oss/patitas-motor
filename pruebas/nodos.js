const Nodo = require('../src/Nodo');

const atencionVacunacion = {motivo: "vacunacion", fecha: "02/02", veterinario: "Dra. Rios", costo: 85000}
const nodoVacunacion = new Nodo(atencionVacunacion)

const atencionPeso = {motivo: "control de peso", fecha: "15/03", veterinario: "Dr. Gomez", costo: 40000}
const nodoPeso = new Nodo(atencionPeso)

const atencionDental = {motivo: "limpieza dental", fecha: "20/05", veterinario: "Dra. Rios", costo: 150000}
const nodoDental = new Nodo(atencionDental)

const cabeza = nodoVacunacion
nodoVacunacion.siguiente = nodoPeso
nodoPeso.siguiente = nodoDental

function pesos(valor) {
    if (valor === null || valor === undefined) {
        return "sin datos";
    }
    return `$${Math.round(valor).toLocaleString("es-CO")}`;
}

let actual = cabeza
while (actual !== null) {
    console.log(`${actual.dato.motivo} ${actual.dato.fecha} ${actual.dato.veterinario} ${pesos(actual.dato.costo)}`)
    actual = actual.siguiente
}

let acumulador = 0
actual = cabeza;
while (actual !== null) {
    acumulador = acumulador + actual.dato.costo
    actual = actual.siguiente
}
console.log(`${pesos(acumulador)}`)
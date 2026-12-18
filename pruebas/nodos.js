// MiniReto 1: tres nodos enlazados a mano.
const Nodo = require("../src/estructuras/Nodo");

const atencionVacunacion = { fecha: "02/02", motivo: "vacunacion", veterinario: "Dra. Rios", costo: 85000 };
const atencionPeso = { fecha: "15/03", motivo: "control de peso", veterinario: "Dr. Gomez", costo: 40000 };
const atencionDental = { fecha: "20/05", motivo: "limpieza dental", veterinario: "Dra. Rios", costo: 150000 };

const nodoVacunacion = new Nodo(atencionVacunacion);
const nodoPeso = new Nodo(atencionPeso);
const nodoDental = new Nodo(atencionDental);

const cabeza = nodoVacunacion;
nodoVacunacion.siguiente = nodoPeso;
nodoPeso.siguiente = nodoDental;

function pesos(valor) {
    return `$${valor.toLocaleString("es-CO")}`;
}

function imprimirHistorial(inicio) {
    let actual = inicio;
    while (actual !== null) {
        const a = actual.dato;
        console.log(`${a.fecha}  ${a.motivo.padEnd(18)}${a.veterinario.padEnd(12)}${pesos(a.costo)}`);
        actual = actual.siguiente;
    }
}

function costoTotal(inicio) {
    let total = 0;
    let actual = inicio;
    while (actual !== null) {
        total = total + actual.dato.costo;
        actual = actual.siguiente;
    }
    return total;
}

console.log("Historial de Lola");
imprimirHistorial(cabeza);
console.log(`Costo total: ${pesos(costoTotal(cabeza))}`);

console.log("\nCon el enlace de la cabeza cortado");
nodoVacunacion.siguiente = null;
imprimirHistorial(cabeza);
console.log(`Costo total: ${pesos(costoTotal(cabeza))} (los otros dos nodos existen, pero ya no se alcanzan desde la cabeza)`);

nodoVacunacion.siguiente = nodoPeso;
console.log(`\nEnlace restablecido. Costo total: ${pesos(costoTotal(cabeza))}`);

// MiniReto 5: cuanto tarda encolar y desencolar 100.000 turnos con nodos y con un arreglo.
const { performance } = require("perf_hooks");
const Cola = require("../src/estructuras/Cola");

const N = 100000;
const turno = { mascota: "Lola", tutor: "Tutor", llegada: "08:00", motivo: "Consulta" };

function medir(etiqueta, accion) {
    const inicio = performance.now();
    accion();
    return { etiqueta, ms: Number((performance.now() - inicio).toFixed(2)) };
}

const cola = new Cola();
const arreglo = [];
const filas = [
    { estructura: "Cola con nodos", operacion: "encolar x 100.000", ms: medir("", () => { for (let i = 0; i < N; i++) cola.encolar(turno); }).ms },
    { estructura: "Cola con nodos", operacion: "desencolar x 100.000", ms: medir("", () => { for (let i = 0; i < N; i++) cola.desencolar(); }).ms },
    { estructura: "Arreglo (push / shift)", operacion: "push x 100.000", ms: medir("", () => { for (let i = 0; i < N; i++) arreglo.push(turno); }).ms },
    { estructura: "Arreglo (push / shift)", operacion: "shift x 100.000", ms: medir("", () => { for (let i = 0; i < N; i++) arreglo.shift(); }).ms }
];
console.log(`Tiempos con ${N.toLocaleString("es-CO")} turnos (ms), en este equipo:`);
console.table(filas);

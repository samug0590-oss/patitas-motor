// MiniReto 11: tiempo y limite de la recursion con listas de distinto tamano.
const { performance } = require("perf_hooks");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function construir(n) {
    const lista = new ListaEnlazada();
    for (let i = 0; i < n; i++) {
        lista.agregarAlFinal({ fecha: "01/01", motivo: "x", veterinario: "x", costo: 1 });
    }
    return lista;
}

function cronometrar(accion) {
    const inicio = performance.now();
    let resultado;
    try {
        resultado = accion();
    } catch (error) {
        return { resultado: error.name, ms: "-" };
    }
    return { resultado, ms: Number((performance.now() - inicio).toFixed(3)) };
}

const filas = [];
for (const n of [1000, 5000, 10000, 100000]) {
    const lista = construir(n);
    const guardado = cronometrar(() => lista.obtenerTamanio());
    const iterativo = cronometrar(() => {
        let contados = 0;
        lista.recorrer(() => { contados = contados + 1; });
        return contados;
    });
    const recursivo = cronometrar(() => lista.tamanioRecursivo());
    filas.push({
        n,
        "tamanio guardado (resultado / ms)": `${guardado.resultado} / ${guardado.ms}`,
        "contar con ciclo (resultado / ms)": `${iterativo.resultado} / ${iterativo.ms}`,
        "tamanioRecursivo (resultado / ms)": `${recursivo.resultado} / ${recursivo.ms}`
    });
}
console.table(filas);

// MiniReto 11: versiones recursivas de la lista contra las iterativas.
const { cargarRegistro } = require("../src/reporte");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { verificar, resumen } = require("./ayuda");

const registro = cargarRegistro();

function costoIterativo(lista) {
    let total = 0;
    lista.recorrer((a) => { total = total + a.costo; });
    return total;
}

for (const mascota of registro.mascotas()) {
    const h = registro.obtenerHistorial(mascota);
    verificar(`${mascota}: tamanioRecursivo igual al tamanio guardado`, h.obtenerTamanio(), h.tamanioRecursivo());
    verificar(`${mascota}: costoTotalRecursivo igual al iterativo`, costoIterativo(h), h.costoTotalRecursivo());
}

const lola = registro.obtenerHistorial("Lola");
const esDental = (a) => a.motivo === "Limpieza dental";
verificar("buscarRecursivo encuentra lo mismo que buscar", lola.buscar(esDental), lola.buscarRecursivo(esDental));
verificar("buscarRecursivo sin resultado devuelve null", null, lola.buscarRecursivo((a) => a.motivo === "Cirugia"));

const alReves = [];
lola.imprimirAlReves((a) => alReves.push(a.fecha));
verificar("imprimirAlReves visita primero la atencion mas reciente", ["20/05", "15/03", "02/02"], alReves);
console.log("   Salida por defecto de imprimirAlReves() para Lola:");
lola.imprimirAlReves();

const vacia = new ListaEnlazada();
verificar("Lista vacia: tamanioRecursivo", 0, vacia.tamanioRecursivo());
verificar("Lista vacia: costoTotalRecursivo", 0, vacia.costoTotalRecursivo());
verificar("Lista vacia: buscarRecursivo", null, vacia.buscarRecursivo(() => true));
const visitados = [];
vacia.imprimirAlReves((d) => visitados.push(d));
verificar("Lista vacia: imprimirAlReves no visita nada", [], visitados);

const mia = registro.obtenerHistorial("Mia");
verificar("La atencion de costo 0 cuenta en el tamanio recursivo", 2, mia.tamanioRecursivo());
verificar("Y suma 0 al costo recursivo", 280000, mia.costoTotalRecursivo());

resumen();

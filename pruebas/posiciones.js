// MiniReto 7: operaciones por posicion de la lista (las usa el Editor para deshacer).
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { verificar, verificarLista, resumen } = require("./ayuda");

const es = (x) => (dato) => dato === x;

function listaCon(...datos) {
    const lista = new ListaEnlazada();
    datos.forEach((d) => lista.agregarAlFinal(d));
    return lista;
}

console.log("--- Operaciones por posicion (las usa el Editor) ---");
const pos = listaCon("A", "B", "C");
verificar("indiceDe B es 1", 1, pos.indiceDe(es("B")));
verificar("indiceDe ausente es -1", -1, pos.indiceDe(es("Z")));
verificar("insertarEn(1, X) devuelve true", true, pos.insertarEn(1, "X"));
verificarLista("Queda [A, X, B, C]", pos, ["A", "X", "B", "C"], "A", "C", 4);
verificar("eliminarEn(1) devuelve X", "X", pos.eliminarEn(1));
verificar("eliminarEn fuera de rango devuelve null", null, pos.eliminarEn(9));
verificar("insertarEn fuera de rango devuelve false", false, pos.insertarEn(9, "Q"));
verificarLista("Queda [A, B, C]", pos, ["A", "B", "C"], "A", "C", 3);

resumen();

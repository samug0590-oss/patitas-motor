// MiniReto 2: los seis casos de insercion en los extremos, mas la lista vacia.
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { verificar, verificarLista, resumen } = require("./ayuda");

const vacia = new ListaEnlazada();
verificarLista("Lista vacia", vacia, [], null, null, 0);
verificar("Lista vacia: estaVacia", true, vacia.estaVacia());
let llamadas = 0;
vacia.recorrer(() => { llamadas = llamadas + 1; });
verificar("Lista vacia: recorrer no ejecuta el callback", 0, llamadas);

const caso1 = new ListaEnlazada();
caso1.agregarAlFinal("A");
verificarLista("Caso 1 (vacia, al final)", caso1, ["A"], "A", "A", 1);

const caso2 = new ListaEnlazada();
caso2.agregarAlInicio("A");
verificarLista("Caso 2 (vacia, al inicio)", caso2, ["A"], "A", "A", 1);

const caso3 = new ListaEnlazada();
caso3.agregarAlFinal("A");
caso3.agregarAlFinal("B");
verificarLista("Caso 3 (un nodo, al final)", caso3, ["A", "B"], "A", "B", 2);

const caso4 = new ListaEnlazada();
caso4.agregarAlFinal("A");
caso4.agregarAlInicio("B");
verificarLista("Caso 4 (un nodo, al inicio)", caso4, ["B", "A"], "B", "A", 2);

const caso5 = new ListaEnlazada();
["A", "B", "C"].forEach((d) => caso5.agregarAlFinal(d));
caso5.agregarAlFinal("D");
verificarLista("Caso 5 (varios, al final)", caso5, ["A", "B", "C", "D"], "A", "D", 4);

const caso6 = new ListaEnlazada();
["A", "B", "C"].forEach((d) => caso6.agregarAlFinal(d));
caso6.agregarAlInicio("D");
verificarLista("Caso 6 (varios, al inicio)", caso6, ["D", "A", "B", "C"], "D", "C", 4);

const mezcla = new ListaEnlazada();
["A", "B", "C"].forEach((d) => mezcla.agregarAlFinal(d));
mezcla.agregarAlInicio("X");
mezcla.agregarAlInicio("Y");
verificarLista("Operaciones mezcladas", mezcla, ["Y", "X", "A", "B", "C"], "Y", "C", 5);
verificar("estaVacia es false con datos", false, mezcla.estaVacia());

const grande = new ListaEnlazada();
for (let i = 1; i <= 1000; i++) {
    grande.agregarAlFinal(i);
}
verificarLista("Lista de 1.000", grande, grande.aArreglo(), 1, 1000, 1000);

resumen();

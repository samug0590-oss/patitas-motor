// MiniReto 3: buscar, insertarDespuesDe y eliminar. Las seis situaciones del reto y extras.
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const { verificar, verificarLista, resumen } = require("./ayuda");

const es = (x) => (dato) => dato === x;

function listaCon(...datos) {
    const lista = new ListaEnlazada();
    datos.forEach((d) => lista.agregarAlFinal(d));
    return lista;
}

console.log("--- buscar ---");
const l = listaCon("A", "B", "C");
verificar("buscar un dato presente", "B", l.buscar(es("B")));
verificar("buscar un dato ausente", null, l.buscar(es("Z")));
verificar("buscar en lista vacia", null, new ListaEnlazada().buscar(es("A")));

console.log("--- Las seis situaciones ---");
const s1 = new ListaEnlazada();
verificar("S1 eliminar en lista vacia devuelve null", null, s1.eliminar(es("A")));
verificarLista("S1 lista sigue vacia", s1, [], null, null, 0);

const s2 = listaCon("A");
verificar("S2 quitar el unico nodo devuelve su dato", "A", s2.eliminar(es("A")));
verificarLista("S2 ambos extremos quedan vacios", s2, [], null, null, 0);
s2.agregarAlFinal("B");
verificarLista("S2 la lista se reutiliza despues de vaciarse", s2, ["B"], "B", "B", 1);

const s3 = listaCon("A", "B", "C");
verificar("S3 quitar la cabeza devuelve A", "A", s3.eliminar(es("A")));
verificarLista("S3 queda [B, C]", s3, ["B", "C"], "B", "C", 2);

const s4 = listaCon("A", "B", "C");
verificar("S4 quitar la cola devuelve C", "C", s4.eliminar(es("C")));
verificarLista("S4 queda [A, B]", s4, ["A", "B"], "A", "B", 2);
s4.agregarAlFinal("D");
verificarLista("S4 agregar despues de quitar la cola no pierde datos", s4, ["A", "B", "D"], "A", "D", 3);

const s5 = listaCon("A", "B", "C");
verificar("S5 eliminar un dato ausente devuelve null", null, s5.eliminar(es("Z")));
verificarLista("S5 la lista no cambia", s5, ["A", "B", "C"], "A", "C", 3);

const s6 = listaCon("A", "B");
verificar("S6 insertar despues de la cola devuelve true", true, s6.insertarDespuesDe(es("B"), "C"));
verificarLista("S6 la cola pasa al nodo nuevo", s6, ["A", "B", "C"], "A", "C", 3);

console.log("--- Extras ---");
const medio = listaCon("A", "B", "C");
verificar("Quitar un nodo del medio devuelve B", "B", medio.eliminar(es("B")));
verificarLista("Queda [A, C]", medio, ["A", "C"], "A", "C", 2);

const insMedio = listaCon("A", "C");
verificar("Insertar B despues de A devuelve true", true, insMedio.insertarDespuesDe(es("A"), "B"));
verificarLista("Queda [A, B, C] y la cola sigue siendo C", insMedio, ["A", "B", "C"], "A", "C", 3);

const sinRef = listaCon("A", "B");
verificar("Insertar despues de una referencia ausente devuelve false", false, sinRef.insertarDespuesDe(es("Z"), "X"));
verificarLista("La lista no cambia", sinRef, ["A", "B"], "A", "B", 2);
verificar("Insertar en lista vacia devuelve false", false, new ListaEnlazada().insertarDespuesDe(es("A"), "X"));

const repetidos = listaCon("A", "B", "A");
verificar("eliminar quita solo la primera coincidencia", "A", repetidos.eliminar(es("A")));
verificarLista("Quedan [B, A]", repetidos, ["B", "A"], "B", "A", 2);

const vaciar = listaCon("A", "B", "C");
["A", "B", "C"].forEach((d) => vaciar.eliminar(es(d)));
verificarLista("Vaciar eliminando todo", vaciar, [], null, null, 0);

resumen();

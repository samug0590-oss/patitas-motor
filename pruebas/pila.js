// MiniReto 7: pila LIFO.
const Pila = require("../src/estructuras/Pila");
const { verificar, resumen } = require("./ayuda");

const pila = new Pila();
verificar("Pila vacia: estaVacia", true, pila.estaVacia());
verificar("Pila vacia tolera desapilar", null, pila.desapilar());
verificar("Pila vacia tolera verTope", null, pila.verTope());
["A", "B", "C"].forEach((d) => pila.apilar(d));
verificar("El tope es lo ultimo que entro", "C", pila.verTope());
verificar("tamanio", 3, pila.tamanio());
verificar("Sale primero C (LIFO)", "C", pila.desapilar());
verificar("Despues sale B", "B", pila.desapilar());
verificar("Quedan A", ["A"], pila.aArreglo());
pila.desapilar();
verificar("Al vaciarse el tope es null", [null, 0, true], [pila.tope, pila.tamanio(), pila.estaVacia()]);

resumen();

const ListaEnlazada = require('../src/ListaEnlazada')

const vacia = []
const unElemento = ["A"]
const variosElementos = ["A", "B", "C"]

const nodoVacia = new ListaEnlazada(new Nodo(vacia))
const nodoUnElemento = new ListaEnlazada(new Nodo(unElemento))
const nodoVariosElementos = new ListaEnlazada(new Nodo(variosElementos))

/*nodoVacia.agregarAlFinal("A")
console.log("NodoVacio agregarAlFinal", nodoVacia)

nodoVacia.agregarAlInicio("A")
console.log(nodoVacia)*/

nodoUnElemento.agregarAlFinal("B")
console.log(nodoUnElemento)
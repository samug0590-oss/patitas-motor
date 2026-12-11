const ListaEnlazada = require('../src/ListaEnlazada')

const listaCaso1 = new ListaEnlazada()
listaCaso1.agregarAlFinal("A")

const listaCaso2 = new ListaEnlazada()
listaCaso2.agregarAlInicio("A")

const listaCaso3 = new ListaEnlazada()
listaCaso3.agregarAlInicio("A")

const listaCaso4 = new ListaEnlazada()
listaCaso4.agregarAlInicio("A")

const listaCaso5 = new ListaEnlazada()
listaCaso5.agregarAlInicio("A")
listaCaso5.agregarAlFinal("B")
listaCaso5.agregarAlFinal("C")

const listaCaso6 = new ListaEnlazada()
listaCaso6.agregarAlInicio("A")
listaCaso6.agregarAlFinal("B")
listaCaso6.agregarAlFinal("C")

const listaVacia = new ListaEnlazada()

function verificar(descripcion, esperado, obtenido) {
  console.log(descripcion, esperado === obtenido ? "OK" : "DIFERENTE");
}

function verificarCuerpo(nombre, lista, contenido ,primero, ultimo, cantidad) {
    verificar(nombre + ": contenido", contenido, lista.aArreglo().join(",") )
    verificar(nombre + ": primero", primero, lista.cabeza.dato)
    verificar(nombre + ": ultimo", ultimo, lista.cola.dato)
    verificar(nombre + ": cantidad", cantidad, lista.tamanio)
    verificar(nombre + ": un solo nodo", cantidad === 1, lista.cabeza === lista.cola)
    verificar(nombre + ": fin de cadena", null, lista.cola.siguiente)

    let contados = 0;
    lista.recorrer(() => { contados = contados + 1})
    verificar(nombre + ": tamanio igual a nodos reales", contados, lista.tamanio)

    console.log("-".repeat(25))
}

verificarCuerpo("Caso1", listaCaso1, "A", "A", "A", 1)

verificarCuerpo("Caso2", listaCaso2, "A", "A", "A", 1)

listaCaso3.agregarAlFinal("B")
verificarCuerpo("Caso3", listaCaso3, "A,B", "A", "B", 2)

listaCaso4.agregarAlInicio("B")
verificarCuerpo("Caso4", listaCaso4, "B,A", "B", "A", 2)

listaCaso5.agregarAlFinal("D")
verificarCuerpo("Caso5", listaCaso5, "A,B,C,D", "A", "D", 4)

listaCaso6.agregarAlInicio("D")
verificarCuerpo("Caso6", listaCaso6, "D,A,B,C", "D", "C", 4)

verificar("Lista vacia contenido", "" ,listaVacia.aArreglo().join(","))
verificar("Lista vacia cabeza", null, listaVacia.cabeza)
verificar("Lista vacia cola", null, listaVacia.cola)
verificar("Lista vacia tamanio", 0, listaVacia.tamanio)
verificar("Lista vacia esta vacia", true, listaVacia.estaVacia())
comprobarListaVaciaTamanio("Lista vacia" ,listaVacia)

function comprobarListaVaciaTamanio(nombre, lista) {
    let contados = 0;
        lista.recorrer(() => { contados = contados + 1})
        verificar(nombre + " tamanio igual a nodos reales", contados, lista.tamanio)
}
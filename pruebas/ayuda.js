// Ayuda comun de las pruebas: compara lo esperado con lo obtenido y muestra OK o FALLA.
let total = 0;
let fallas = 0;

function verificar(descripcion, esperado, obtenido) {
    total = total + 1;
    const ok = JSON.stringify(esperado) === JSON.stringify(obtenido);
    if (!ok) {
        fallas = fallas + 1;
    }
    const detalle = ok ? "" : ` (esperado: ${JSON.stringify(esperado)}, obtenido: ${JSON.stringify(obtenido)})`;
    console.log(`${ok ? "OK   " : "FALLA"} ${descripcion}${detalle}`);
}

// Revisa las reglas que toda ListaEnlazada debe cumplir despues de cada operacion.
function verificarLista(nombre, lista, contenido, primero, ultimo, cantidad) {
    verificar(`${nombre}: contenido`, contenido, lista.aArreglo());
    verificar(`${nombre}: tamanio`, cantidad, lista.tamanio);
    let contados = 0;
    lista.recorrer(() => {
        contados = contados + 1;
    });
    verificar(`${nombre}: tamanio igual a los nodos reales`, contados, lista.tamanio);
    if (cantidad === 0) {
        verificar(`${nombre}: cabeza y cola vacias`, [null, null], [lista.cabeza, lista.cola]);
    } else {
        verificar(`${nombre}: cabeza`, primero, lista.cabeza.dato);
        verificar(`${nombre}: cola`, ultimo, lista.cola.dato);
        verificar(`${nombre}: el siguiente de la cola es null`, null, lista.cola.siguiente);
        verificar(`${nombre}: cabeza y cola son el mismo nodo solo con un nodo`, cantidad === 1, lista.cabeza === lista.cola);
    }
}

function resumen() {
    console.log(`\n${total - fallas} de ${total} pruebas en OK`);
    if (fallas > 0) {
        console.log(`${fallas} pruebas en FALLA`);
        process.exitCode = 1;
    }
}

module.exports = { verificar, verificarLista, resumen };

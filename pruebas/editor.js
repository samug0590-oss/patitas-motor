// MiniReto 7: los ocho pasos de Moodle, con el historial y las dos pilas tras cada paso.
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const { verificar, resumen } = require("./ayuda");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const esA = (x) => x === "A";

function paso(numero, descripcion, esperado) {
    const historial = registro.obtenerHistorial("Rex").aArreglo();
    const pilas = editor.estadoPilas();
    console.log(`   Paso ${numero}: historial [${historial.join(", ")}] | deshacer ${JSON.stringify(pilas.deshacer)} | rehacer ${JSON.stringify(pilas.rehacer)}`);
    verificar(`Paso ${numero} (${descripcion})`, esperado, historial);
}

editor.agregar("Rex", "A");   paso(1, "agregar A", ["A"]);
editor.agregar("Rex", "B");   paso(2, "agregar B", ["A", "B"]);
editor.eliminar("Rex", esA);  paso(3, "eliminar A", ["B"]);
editor.deshacer();            paso(4, "deshacer: A vuelve a su lugar", ["A", "B"]);
editor.deshacer();            paso(5, "deshacer: se quita B", ["A"]);
editor.rehacer();             paso(6, "rehacer: vuelve B", ["A", "B"]);
editor.agregar("Rex", "C");   paso(7, "agregar C vacia la pila de rehacer", ["A", "B", "C"]);
verificar("Paso 8: rehacer sin nada que rehacer devuelve false", false, editor.rehacer());
paso(8, "rehacer sin efecto", ["A", "B", "C"]);
verificar("La pila de rehacer quedo vacia tras el paso 7", [], editor.estadoPilas().rehacer);

const vacio = new Editor(new RegistroClinico());
verificar("Deshacer con la pila vacia no falla", false, vacio.deshacer());
verificar("Rehacer con la pila vacia no falla", false, vacio.rehacer());
verificar("Eliminar de una mascota que no existe devuelve null", null, vacio.eliminar("Nadie", esA));

const medio = new Editor(new RegistroClinico());
["A", "B", "C"].forEach((d) => medio.agregar("Rex", d));
medio.eliminar("Rex", (x) => x === "B");
medio.deshacer();
verificar("Deshacer una eliminacion intermedia devuelve B a su posicion", ["A", "B", "C"], medio.registro.obtenerHistorial("Rex").aArreglo());

resumen();

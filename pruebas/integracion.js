// MiniReto 8: recepcion + editor + historiales. Al cierre quedan las siete atenciones
// en los historiales que corresponden, aunque una se registro primero en la mascota equivocada.
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Editor = require("../src/dominio/Editor");
const Recepcion = require("../src/dominio/Recepcion");
const { LLEGADAS, simular, registrarAtenciones, totalAtenciones } = require("../src/simulacion");
const { verificar, resumen } = require("./ayuda");

const resultados = simular(LLEGADAS);
const registro = new RegistroClinico();
const editor = new Editor(registro);
registrarAtenciones(resultados, editor, () => {});

verificar("Quedan siete atenciones en total", 7, totalAtenciones(registro));
for (const turno of LLEGADAS) {
    verificar(`${turno.mascota}: tiene su atencion`, [turno.motivo], registro.obtenerHistorial(turno.mascota).aArreglo().map((a) => a.motivo));
}
verificar("Luna conserva solo la suya (la de Kira se retiro)", 1, registro.cantidadAtenciones("Luna"));
verificar("El error y su correccion quedaron en la pila de deshacer", 7, editor.estadoPilas().deshacer.length);
verificar("Sala vacia: llamarSiguiente devuelve null y no falla", null, new Recepcion().llamarSiguiente());

resumen();

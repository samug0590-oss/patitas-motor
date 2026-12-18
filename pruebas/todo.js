// MiniReto 12: por cada estructura, al menos un caso normal y uno borde.
// Ejecutar con: node pruebas/todo.js
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const catalogo = require("../src/dominio/catalogo");
const { cargarRegistro } = require("../src/reporte");
const { LLEGADAS, simular } = require("../src/simulacion");
const { verificar, resumen } = require("./ayuda");

console.log("--- Nodo ---");
const n1 = new Nodo("A");
const n2 = new Nodo("B");
n1.siguiente = n2;
verificar("Normal: dos nodos enlazados", "B", n1.siguiente.dato);
verificar("Borde: un nodo nuevo termina en null", null, new Nodo("X").siguiente);

console.log("--- ListaEnlazada ---");
const lista = new ListaEnlazada();
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlInicio("Z");
verificar("Normal: agregar al inicio y al final", ["Z", "A", "B"], lista.aArreglo());
verificar("Normal: cabeza y cola", ["Z", "B"], [lista.cabeza.dato, lista.cola.dato]);
verificar("Normal: eliminar un nodo del medio", "A", lista.eliminar((d) => d === "A"));
verificar("Normal: buscar", "B", lista.buscar((d) => d === "B"));
verificar("Borde: eliminar un dato ausente", null, lista.eliminar((d) => d === "Q"));
const unica = new ListaEnlazada();
unica.agregarAlFinal("A");
unica.eliminar((d) => d === "A");
verificar("Borde: quitar el unico nodo deja cabeza y cola en null", [null, null, 0], [unica.cabeza, unica.cola, unica.tamanio]);
verificar("Borde: la lista vacia no ejecuta el callback", 0, (() => { let c = 0; new ListaEnlazada().recorrer(() => c++); return c; })());

console.log("--- Cola (FIFO) ---");
const cola = new Cola();
cola.encolar("Lola");
cola.encolar("Toby");
verificar("Normal: sale primero el que llego primero", "Lola", cola.desencolar());
verificar("Normal: verFrente conserva el turno", ["Toby", 1], [cola.verFrente(), cola.tamanio()]);
cola.desencolar();
verificar("Borde: al sacar el ultimo frente y final quedan null", [null, null], [cola.frente, cola.final]);
verificar("Borde: desencolar una cola vacia devuelve null", null, cola.desencolar());

console.log("--- Pila (LIFO) ---");
const pila = new Pila();
pila.apilar(1);
pila.apilar(2);
verificar("Normal: sale primero lo ultimo que entro", 2, pila.desapilar());
verificar("Normal: verTope conserva el elemento", [1, 1], [pila.verTope(), pila.tamanio()]);
pila.desapilar();
verificar("Borde: desapilar una pila vacia devuelve null", null, pila.desapilar());
verificar("Borde: verTope de una pila vacia devuelve null", null, pila.verTope());

console.log("--- RegistroClinico ---");
const registro = cargarRegistro();
verificar("Normal: costo total de Lola", 275000, registro.costoTotal("Lola"));
verificar("Normal: ultima vacunacion de Toby", "05/04", registro.ultimaVacunacion("Toby").fecha);
verificar("Borde: Mia tiene 2 atenciones aunque una cueste 0", 2, registro.cantidadAtenciones("Mia"));
verificar("Borde: Mia sin vacunacion", null, registro.ultimaVacunacion("Mia"));
verificar("Borde: mascota desconocida", 0, registro.cantidadAtenciones("Zeus"));

console.log("--- Recepcion y simulacion ---");
const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
verificar("Normal: la urgencia se llama primero", "Luna", recepcion.llamarSiguiente().mascota);
recepcion.llamarSiguiente();
verificar("Borde: sala vacia devuelve null", null, recepcion.llamarSiguiente());
verificar("Normal: esperas de la simulacion del sabado", [0, 10, 15, 0, 75, 80, 80], simular(LLEGADAS).map((r) => r.espera));
verificar("Borde: sin llegadas no hay turnos", [], simular([]));

console.log("--- Editor (dos pilas) ---");
const editor = new Editor(new RegistroClinico());
editor.agregar("Rex", "A");
editor.agregar("Rex", "B");
editor.eliminar("Rex", (x) => x === "A");
editor.deshacer();
verificar("Normal: deshacer devuelve A a su lugar", ["A", "B"], editor.registro.obtenerHistorial("Rex").aArreglo());
editor.agregar("Rex", "C");
verificar("Normal: una accion nueva vacia la pila de rehacer", [], editor.estadoPilas().rehacer);
verificar("Borde: rehacer sin nada que rehacer", false, editor.rehacer());
verificar("Borde: deshacer con la pila vacia", false, new Editor(new RegistroClinico()).deshacer());

console.log("--- Catalogo recursivo ---");
verificar("Normal: nueve servicios", 9, catalogo.contarServicios(catalogo.catalogo));
verificar("Normal: ruta a Gata", "Patitas > Cirugias > Esterilizacion > Gata", catalogo.rutaDeServicio(catalogo.catalogo, "Gata").join(" > "));
verificar("Normal: paquete de Cirugias con un solo descuento", 702000, catalogo.precioPaquete(catalogo.buscarCategoria(catalogo.catalogo, "Cirugias")));
verificar("Borde: servicio inexistente", null, catalogo.buscarServicio(catalogo.catalogo, "Peluqueria"));
verificar("Borde: categoria vacia", [0, 1, 0], [
    catalogo.contarServicios({ nombre: "V", servicios: [], categorias: [] }),
    catalogo.profundidad({ nombre: "V", servicios: [], categorias: [] }),
    catalogo.precioPaquete({ nombre: "V", servicios: [], categorias: [] })
]);

console.log("--- Recursion en la lista ---");
const lola = registro.obtenerHistorial("Lola");
verificar("Normal: tamanioRecursivo", 3, lola.tamanioRecursivo());
verificar("Normal: costoTotalRecursivo", 275000, lola.costoTotalRecursivo());
const orden = [];
lola.imprimirAlReves((a) => orden.push(a.fecha));
verificar("Normal: imprimirAlReves empieza por la mas reciente", ["20/05", "15/03", "02/02"], orden);
verificar("Borde: buscarRecursivo sin resultado", null, lola.buscarRecursivo(() => false));
verificar("Borde: lista vacia", 0, new ListaEnlazada().tamanioRecursivo());

resumen();

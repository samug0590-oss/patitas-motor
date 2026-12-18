// Demostracion de Patitas v1.0: cinco secciones numeradas.
const RegistroClinico = require("./src/dominio/RegistroClinico");
const Editor = require("./src/dominio/Editor");
const {
    catalogo,
    listarCatalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    buscarCategoria,
    precioPaquete,
    formatoPesos
} = require("./src/dominio/catalogo");
const {
    LLEGADAS,
    simular,
    imprimirReporteDeEsperas,
    registrarAtenciones,
    imprimirHistoriales,
    totalAtenciones
} = require("./src/simulacion");

function titulo(numero, texto) {
    console.log("");
    console.log("=".repeat(64));
    console.log(`${numero}. ${texto.toUpperCase()}`);
    console.log("=".repeat(64));
}

const SERVICIO_BUSCADO = "Gata";

// 1. Catalogo jerarquico
titulo(1, "Catalogo jerarquico de servicios");
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)} | Niveles: ${profundidad(catalogo)}`);

// 2. Simulacion de urgencias
titulo(2, "Simulacion de urgencias (sabado por la manana)");
const resultados = simular(LLEGADAS);
imprimirReporteDeEsperas(resultados);

// 3. Correccion con deshacer y rehacer
titulo(3, "Correccion con deshacer y rehacer");
const registro = new RegistroClinico();
const editor = new Editor(registro);
registrarAtenciones(resultados, editor);
console.log("Ultima atencion registrada: la de Nala.");
editor.deshacer();
console.log(`  Despues de deshacer, Nala tiene ${registro.cantidadAtenciones("Nala")} atenciones.`);
editor.rehacer();
console.log(`  Despues de rehacer, Nala tiene ${registro.cantidadAtenciones("Nala")} atencion.`);
const pilas = editor.estadoPilas();
console.log(`  Pila de deshacer: ${pilas.deshacer.length} acciones | Pila de rehacer: ${pilas.rehacer.length} acciones`);

// 4. Historiales finales
titulo(4, "Historiales finales");
imprimirHistoriales(registro);
console.log(`Total de atenciones registradas: ${totalAtenciones(registro)}`);

// 5. Busqueda de un servicio, su ruta y el paquete de su categoria
titulo(5, "Busqueda de un servicio y paquete de su categoria");
const servicio = buscarServicio(catalogo, SERVICIO_BUSCADO);
const ruta = rutaDeServicio(catalogo, SERVICIO_BUSCADO);
if (servicio === null) {
    console.log(`El servicio "${SERVICIO_BUSCADO}" no existe en el catalogo.`);
} else {
    console.log(`Servicio: ${servicio.nombre} (${formatoPesos(servicio.precio)})`);
    console.log(`Ruta: ${ruta.join(" > ")}`);
    // La categoria del servicio es la penultima de la ruta; su rama principal es la segunda.
    const categoria = buscarCategoria(catalogo, ruta[ruta.length - 2]);
    const rama = buscarCategoria(catalogo, ruta[1]);
    console.log(`Paquete de ${categoria.nombre} (10 % de descuento una sola vez): ${formatoPesos(precioPaquete(categoria))}`);
    console.log(`Paquete de ${rama.nombre} (10 % de descuento una sola vez): ${formatoPesos(precioPaquete(rama))}`);
}

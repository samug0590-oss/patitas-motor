// MiniReto 10: buscar un servicio, su ruta, el paquete y el rango de precios.
const {
    catalogo, buscarServicio, rutaDeServicio, buscarCategoria, contarServicios,
    precioPaquete, precioPaqueteDescuentoRepetido, serviciosEnRango
} = require("../src/dominio/catalogo");
const { verificar, resumen } = require("./ayuda");

const vacia = { nombre: "Vacia", servicios: [], categorias: [] };
verificar("Categoria vacia: buscar devuelve null", null, buscarServicio(vacia, "Gata"));
verificar("Categoria vacia: paquete 0", 0, precioPaquete(vacia));
verificar("Categoria vacia: rango vacio", [], serviciosEnRango(vacia, 0, 999999));

console.log("--- Busqueda y ruta ---");
verificar("Gata se encuentra", 280000, buscarServicio(catalogo, "Gata").precio);
verificar("Peluqueria devuelve null", null, buscarServicio(catalogo, "Peluqueria"));
verificar("Ruta a Gata", ["Patitas", "Cirugias", "Esterilizacion", "Gata"], rutaDeServicio(catalogo, "Gata"));
verificar("Ruta a un servicio cercano a la raiz", ["Patitas", "Consultas", "Consulta general"], rutaDeServicio(catalogo, "Consulta general"));
verificar("Ruta a Peluqueria es null", null, rutaDeServicio(catalogo, "Peluqueria"));
verificar("La busqueda ignora mayusculas", "Gata", buscarServicio(catalogo, "gata").nombre);

console.log("--- Paquete y rango ---");
const cirugias = buscarCategoria(catalogo, "Cirugias");
verificar("Servicios de Cirugias", 3, contarServicios(cirugias));
verificar("Paquete de Cirugias: 780.000 menos 10 %", 702000, precioPaquete(cirugias));
verificar("Contraste: descuento repetido en cada nivel", 631800, precioPaqueteDescuentoRepetido(cirugias));
const nombres = serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
verificar("Entre 80.000 y 150.000 hay cinco servicios", ["Consulta a domicilio", "Dermatologia", "Cardiologia", "Con anestesia", "Triple felina"], nombres);
verificar("El rango incluye ambos limites", ["Con anestesia"], serviciosEnRango(catalogo, 150000, 150000).map((s) => s.nombre));
verificar("Rango sin coincidencias", [], serviciosEnRango(catalogo, 1, 2));

resumen();

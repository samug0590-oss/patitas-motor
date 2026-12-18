// MiniReto 9: contar, listar y calcular la profundidad (recursion sobre el catalogo).
const { catalogo, contarServicios, listarCatalogo, profundidad, buscarCategoria } = require("../src/dominio/catalogo");
const { verificar, resumen } = require("./ayuda");

console.log("--- Catalogo original ---");
verificar("Nueve servicios", 9, contarServicios(catalogo));
verificar("Tres niveles contando Patitas como raiz", 3, profundidad(catalogo));

const lineas = [];
listarCatalogo(catalogo, 0, (t) => lineas.push(t));
verificar("El listado tiene una linea por servicio y por categoria (9 + 7)", 16, lineas.length);
verificar("La raiz no lleva sangria", "Patitas", lineas[0]);
verificar("Una subcategoria lleva dos espacios mas", "  Consultas", lineas[1]);

console.log("--- Extension sin cambiar las funciones ---");
const ampliado = structuredClone(catalogo);
const especializada = buscarCategoria(ampliado, "Especializada");
especializada.categorias.push({
    nombre: "Oftalmologia",
    servicios: [{ nombre: "Consulta oftalmologica", precio: 130000 }],
    categorias: []
});
verificar("Con Oftalmologia hay diez servicios", 10, contarServicios(ampliado));
verificar("Con Oftalmologia hay cuatro niveles", 4, profundidad(ampliado));
const lineasNuevas = [];
listarCatalogo(ampliado, 0, (t) => lineasNuevas.push(t));
verificar("El listado se actualiza solo", true, lineasNuevas.some((t) => t.includes("Consulta oftalmologica")));
verificar("El catalogo original no se altero", 9, contarServicios(catalogo));

console.log("--- Casos base ---");
const vacia = { nombre: "Vacia", servicios: [], categorias: [] };
verificar("Categoria vacia: 0 servicios", 0, contarServicios(vacia));
verificar("Categoria vacia: 1 nivel", 1, profundidad(vacia));

resumen();

// Catalogo jerarquico de servicios (MiniReto 9 y 10). Cada categoria tiene la misma forma:
// { nombre, servicios: [{ nombre, precio }], categorias: [ ...categorias hijas ] }
//
// OJO: el catalogo original de Moodle no venia en la guia. Este se reconstruyo para que
// cumpla todos sus valores de control: 9 servicios y 3 niveles; Gata cuesta 280.000, Perra
// 350.000 y Con anestesia 150.000 (paquete de Cirugias: 780.000 y 702.000 con descuento);
// "Peluqueria" no existe; entre 80.000 y 150.000 hay cinco servicios (Consulta a domicilio,
// Dermatologia, Cardiologia, Con anestesia y Triple felina). Los precios de Consulta general,
// Consulta a domicilio, Dermatologia, Cardiologia, Vacuna anual y Triple felina son supuestos:
// reemplazalos por los de Moodle.
const { formatoPesos } = require("../formato");

const catalogo = {
    nombre: "Patitas",
    servicios: [],
    categorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 120000 }
            ],
            categorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatologia", precio: 110000 },
                        { nombre: "Cardiologia", precio: 140000 }
                    ],
                    categorias: []
                }
            ]
        },
        {
            nombre: "Cirugias",
            servicios: [],
            categorias: [
                {
                    nombre: "Esterilizacion",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    categorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    categorias: []
                }
            ]
        },
        {
            nombre: "Vacunacion",
            servicios: [
                { nombre: "Vacuna anual", precio: 70000 },
                { nombre: "Triple felina", precio: 95000 }
            ],
            categorias: []
        }
    ]
};

function serviciosDe(categoria) {
    return categoria.servicios || [];
}

function hijasDe(categoria) {
    return categoria.categorias || [];
}

function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// Caso base: una categoria sin hijas (el ciclo no da vueltas y devuelve solo lo local).
// Reduccion: cada hija es una categoria mas pequena. Combinacion: suma de lo local y lo de las hijas.
function contarServicios(categoria) {
    let total = serviciosDe(categoria).length;
    for (const hija of hijasDe(categoria)) {
        total = total + contarServicios(hija);
    }
    return total;
}

// Imprime con sangria que crece un nivel por cada bajada. "escribir" permite capturar la salida.
function listarCatalogo(categoria, nivel = 0, escribir = console.log) {
    const sangria = "  ".repeat(nivel);
    escribir(`${sangria}${categoria.nombre}`);
    for (const servicio of serviciosDe(categoria)) {
        escribir(`${sangria}  - ${servicio.nombre}: ${formatoPesos(servicio.precio)}`);
    }
    for (const hija of hijasDe(categoria)) {
        listarCatalogo(hija, nivel + 1, escribir);
    }
}

// Caso base: sin hijas hay un nivel. Combinacion: 1 + la mayor profundidad de las hijas.
function profundidad(categoria) {
    const hijas = hijasDe(categoria);
    if (hijas.length === 0) {
        return 1;
    }
    let mayor = 0;
    for (const hija of hijas) {
        const p = profundidad(hija);
        if (p > mayor) {
            mayor = p;
        }
    }
    return 1 + mayor;
}

// Devuelve la categoria con ese nombre (buscando en todas las ramas) o null.
function buscarCategoria(categoria, nombre) {
    if (normalizar(categoria.nombre) === normalizar(nombre)) {
        return categoria;
    }
    for (const hija of hijasDe(categoria)) {
        const encontrada = buscarCategoria(hija, nombre);
        if (encontrada !== null) {
            return encontrada;
        }
    }
    return null;
}


module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarCategoria,
    formatoPesos
};


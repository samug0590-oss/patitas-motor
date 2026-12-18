// Formato de pesos colombianos: 85000 -> "$85.000"
function formatoPesos(valor) {
    return `$${valor.toLocaleString("es-CO")}`;
}

module.exports = { formatoPesos };

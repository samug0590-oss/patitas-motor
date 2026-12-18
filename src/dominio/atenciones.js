// Las ocho atenciones de la muestra clinica (MiniReto 4).
// OJO: los datos de Lola salen de la guia. Los de Toby y Mia se armaron para que
// coincidan con los totales de la guia (265.000 y 280.000 COP, ultima vacunacion de
// Toby el 05/04, Mia sin vacunacion y con un control posquirurgico de costo 0).
// Si la tabla de Moodle trae otros motivos, fechas o costos, reemplaza estas filas.
const atenciones = [
    { mascota: "Lola", fecha: "02/02", motivo: "Vacunacion anual", veterinario: "Dra. Rios", costo: 85000 },
    { mascota: "Lola", fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gomez", costo: 40000 },
    { mascota: "Lola", fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Rios", costo: 150000 },
    { mascota: "Toby", fecha: "10/03", motivo: "Consulta dermatologica", veterinario: "Dr. Gomez", costo: 120000 },
    { mascota: "Toby", fecha: "05/04", motivo: "Vacunacion anual", veterinario: "Dra. Rios", costo: 85000 },
    { mascota: "Toby", fecha: "18/05", motivo: "Desparasitacion", veterinario: "Dr. Gomez", costo: 60000 },
    { mascota: "Mia", fecha: "12/03", motivo: "Cirugia de esterilizacion", veterinario: "Dra. Rios", costo: 280000 },
    { mascota: "Mia", fecha: "26/03", motivo: "Control posquirurgico", veterinario: "Dr. Gomez", costo: 0 }
];

module.exports = atenciones;

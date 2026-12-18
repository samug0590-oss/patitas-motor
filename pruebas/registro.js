// MiniReto 4: una lista por mascota, costos y ultima vacunacion.
const RegistroClinico = require("../src/dominio/RegistroClinico");
const { cargarRegistro } = require("../src/reporte");
const { verificar, resumen } = require("./ayuda");

const registro = cargarRegistro();
verificar("Mascotas registradas", ["Lola", "Toby", "Mia"], registro.mascotas());
verificar("Lola: atenciones", 3, registro.cantidadAtenciones("Lola"));
verificar("Lola: costo total", 275000, registro.costoTotal("Lola"));
verificar("Lola: ultima vacunacion", "02/02", registro.ultimaVacunacion("Lola").fecha);
verificar("Toby: atenciones", 3, registro.cantidadAtenciones("Toby"));
verificar("Toby: costo total", 265000, registro.costoTotal("Toby"));
verificar("Toby: ultima vacunacion", "05/04", registro.ultimaVacunacion("Toby").fecha);
verificar("Mia: atenciones (cuenta la de costo 0)", 2, registro.cantidadAtenciones("Mia"));
verificar("Mia: costo total", 280000, registro.costoTotal("Mia"));
verificar("Mia: sin vacunacion", null, registro.ultimaVacunacion("Mia"));
verificar("Mascota desconocida: cantidad", 0, registro.cantidadAtenciones("Zeus"));
verificar("Mascota desconocida: ultima vacunacion", null, registro.ultimaVacunacion("Zeus"));
verificar("El historial es cronologico", ["02/02", "15/03", "20/05"], registro.obtenerHistorial("Lola").aArreglo().map((a) => a.fecha));

const dos = new RegistroClinico();
dos.registrarAtencion("Rex", { fecha: "10/01", motivo: "Vacunacion anual", veterinario: "Dra. Rios", costo: 80000 });
dos.registrarAtencion("Rex", { fecha: "12/02", motivo: "Control de peso", veterinario: "Dr. Gomez", costo: 30000 });
dos.registrarAtencion("Rex", { fecha: "20/06", motivo: "Vacunacion de refuerzo", veterinario: "Dra. Rios", costo: 90000 });
verificar("Con dos vacunas devuelve la mas reciente (20/06) y no la antigua", "20/06", dos.ultimaVacunacion("Rex").fecha);

const fuera = new RegistroClinico();
fuera.registrarAtencion("Rex", { fecha: "20/06", motivo: "Vacunacion", veterinario: "Dra. Rios", costo: 90000 });
fuera.registrarAtencion("Rex", { fecha: "10/01", motivo: "Vacunacion", veterinario: "Dra. Rios", costo: 80000 });
verificar("Gana la fecha mas reciente aunque no sea la ultima de la lista", "20/06", fuera.ultimaVacunacion("Rex").fecha);

const tilde = new RegistroClinico();
tilde.registrarAtencion("Rex", { fecha: "01/03", motivo: "Vacunaci\u00f3n anual", veterinario: "Dra. Rios", costo: 80000 });
verificar("Reconoce 'Vacunación' con tilde", "01/03", tilde.ultimaVacunacion("Rex").fecha);

resumen();

// MiniReto 6: dos colas y un reloj. Contraste con la tabla de la guia.
const Recepcion = require("../src/dominio/Recepcion");
const { LLEGADAS, simular, estadisticasPorTipo } = require("../src/simulacion");
const { verificar, resumen } = require("./ayuda");

const r = new Recepcion();
verificar("Sala vacia: llamarSiguiente devuelve null", null, r.llamarSiguiente());
r.registrarLlegada({ mascota: "Toby", tipo: "General" });
r.registrarLlegada({ mascota: "Max", tipo: "General" });
r.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
verificar("Una urgencia pasa antes que las consultas", "Luna", r.llamarSiguiente().mascota);
verificar("Dentro del tipo se respeta el orden de llegada", "Toby", r.llamarSiguiente().mascota);
verificar("Luego sigue Max", "Max", r.llamarSiguiente().mascota);
let error = null;
try {
    r.registrarLlegada({ mascota: "X", tipo: "Otro" });
} catch (e) {
    error = e.message;
}
verificar("Un tipo desconocido se rechaza", "Tipo de turno desconocido: Otro", error);

const resultados = simular(LLEGADAS);
verificar("Orden de atencion", ["Toby", "Luna", "Kira", "Rocky", "Max", "Simon", "Nala"], resultados.map((x) => x.mascota));
verificar("Horas de inicio", ["08:00", "08:20", "08:40", "09:00", "09:20", "09:40", "10:00"], resultados.map((x) => x.inicio));
verificar("Esperas", [0, 10, 15, 0, 75, 80, 80], resultados.map((x) => x.espera));
const urg = estadisticasPorTipo(resultados, "Urgencia");
const gen = estadisticasPorTipo(resultados, "General");
verificar("Promedio de urgencias (10+15+0)/3", 8.33, Number(urg.promedio.toFixed(2)));
verificar("Promedio de generales (0+75+80+80)/4", 58.75, gen.promedio);
verificar("Urgencias sin espera", 1, urg.sinEspera);
verificar("Generales sin espera", 1, gen.sinEspera);

verificar("Sin llegadas: resultado vacio", [], simular([]));
const unico = simular([{ mascota: "Solo", tipo: "General", llegada: "10:00" }]);
verificar("Un solo turno entra al llegar", ["10:00", 0], [unico[0].inicio, unico[0].espera]);
const hueco = simular([
    { mascota: "A", tipo: "General", llegada: "08:00" },
    { mascota: "B", tipo: "General", llegada: "09:00" }
]);
verificar("Si nadie espera, el reloj salta a la proxima llegada", ["09:00", 0], [hueco[1].inicio, hueco[1].espera]);

resumen();

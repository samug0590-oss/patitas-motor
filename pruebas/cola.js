// MiniReto 5: cola FIFO con cinco turnos.
const Cola = require("../src/estructuras/Cola");
const { verificar, resumen } = require("./ayuda");

const cola = new Cola();
verificar("Cola vacia: estaVacia", true, cola.estaVacia());
verificar("Cola vacia: desencolar devuelve null", null, cola.desencolar());
verificar("Cola vacia: verFrente devuelve null", null, cola.verFrente());

const turnos = ["Lola", "Toby", "Mia", "Max", "Luna"].map((mascota, i) => ({
    mascota,
    tutor: `Tutor ${i + 1}`,
    llegada: `08:${String(i * 5).padStart(2, "0")}`,
    motivo: "Consulta"
}));
turnos.forEach((t) => cola.encolar(t));
verificar("Cinco turnos: tamanio", 5, cola.tamanio());
verificar("El frente es el mas antiguo (Lola)", "Lola", cola.verFrente().mascota);
verificar("verFrente no saca el turno", 5, cola.tamanio());
verificar("El final es el mas nuevo (Luna)", "Luna", cola.final.dato.mascota);
verificar("Sale primero Lola (FIFO)", "Lola", cola.desencolar().mascota);
verificar("Despues de desencolar una vez: frente Toby", "Toby", cola.verFrente().mascota);
verificar("Orden restante", ["Toby", "Mia", "Max", "Luna"], cola.aArreglo().map((t) => t.mascota));
cola.encolar({ mascota: "Nala" });
verificar("Un turno nuevo entra al final", ["Toby", "Mia", "Max", "Luna", "Nala"], cola.aArreglo().map((t) => t.mascota));

while (!cola.estaVacia()) {
    cola.desencolar();
}
verificar("Al sacar el ultimo turno frente y final quedan en null", [null, null, 0], [cola.frente, cola.final, cola.tamanio()]);
cola.encolar({ mascota: "Zeus" });
verificar("La cola se reutiliza despues de vaciarse", "Zeus", cola.verFrente().mascota);

resumen();

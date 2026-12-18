const Cola = require("../src/estructuras/Cola");

const turno = (m) => ({ mascota: m, tutor: "Tutor de " + m, llegada: "08:00", motivo: "Consulta" });

const c = new Cola();
console.log("1. Vacía: desencolar =", c.desencolar(), "| verFrente =", c.verFrente(), "(esperado: null | null)");

["Lola", "Toby", "Mía", "Max", "Luna"].forEach((m) => c.encolar(turno(m)));
console.log("2. Tamaño:", c.tamanio(), "(esperado: 5)");
console.log("3. verFrente:", c.verFrente().mascota, "| tamaño sigue:", c.tamanio(), "(esperado: Lola | 5)");
console.log("4. desencolar:", c.desencolar().mascota, "(esperado: Lola)");
console.log("5. Nuevo frente:", c.verFrente().mascota, "| tamaño:", c.tamanio(), "(esperado: Toby | 4)");

const u = new Cola();
u.encolar(turno("Solo"));
u.desencolar();
console.log("6. Sacar el último: frente =", u.frente, "| final =", u.final, "(esperado: null | null)");
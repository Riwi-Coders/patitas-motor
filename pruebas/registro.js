const RegistroClinico = require("../src/dominio/RegistroClinico");

const r = new RegistroClinico();
r.registrarAtencion("Rex", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 });
r.registrarAtencion("Rex", { fecha: "10/11", motivo: "Vacunación refuerzo", veterinario: "Dra. Ríos", costo: 90000 });
console.log("Última vacuna de Rex:", r.ultimaVacunacion("Rex").fecha, "(esperado: 10/11)");
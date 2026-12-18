const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const r = new RegistroClinico();
r.registrarAtencion("Lola", { fecha: "02/02", motivo: "Vacunación anual", costo: 85000 });
r.registrarAtencion("Lola", { fecha: "15/03", motivo: "Control de peso", costo: 40000 });
r.registrarAtencion("Lola", { fecha: "20/05", motivo: "Limpieza dental", costo: 150000 });
const l = r.obtenerHistorial("Lola");

console.log("1. Tamaño:", l.tamanioRecursivo(), "(esperado: 3)");
console.log("2. Costo:", l.costoTotalRecursivo(), "(esperado: 275000)");
console.log("3. Buscar:", l.buscarRecursivo((a) => a.costo === 40000).motivo, "(esperado: Control de peso)");
console.log("4. Ausente:", l.buscarRecursivo((a) => a.motivo === "Cirugía"), "(esperado: null)");
console.log("5. Al revés (esperado: Limpieza dental, Control de peso, Vacunación anual):");
l.imprimirAlReves();
console.log("6. Lista vacía:", new ListaEnlazada().tamanioRecursivo(), "(esperado: 0)");
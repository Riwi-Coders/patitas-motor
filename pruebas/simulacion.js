const Recepcion = require("../src/dominio/Recepcion");
const { simular, ejecutarSimulacion, llegadas, promedio } = require("../src/simulacion");

const rec = new Recepcion();
console.log("1. Sala vacía:", rec.llamarSiguiente(), "(esperado: null)");
rec.registrarLlegada({ mascota: "Max", tipo: "general" });
rec.registrarLlegada({ mascota: "Luna", tipo: "urgencia" });
console.log("2. Primero:", rec.llamarSiguiente().mascota, "(esperado: Luna, urgencia primero)");
console.log("3. Después:", rec.llamarSiguiente().mascota, "(esperado: Max)");

const { resultados } = simular(llegadas);
console.log("4. Orden:", resultados.map((r) => r.mascota).join(", "),
    "\n   (esperado: Toby, Luna, Kira, Rocky, Max, Simón, Nala)");
console.log("5. Esperas:", resultados.map((r) => r.espera).join(", "), "(esperado: 0, 10, 15, 0, 75, 80, 80)");
console.log("6. Promedios:", promedio(resultados, "urgencia").toFixed(2), promedio(resultados, "general"), "(esperado: 8.33 58.75)");

const { ejecutarSimulacion } = require("../src/simulacion");

const { registro } = ejecutarSimulacion();
let total = 0;
for (const m of registro.historiales.keys()) total += registro.obtenerHistorial(m).obtenerTamanio();
console.log("7. Atenciones al cierre:", total, "(esperado: 7)");
console.log("8. Atenciones de Rocky:", registro.obtenerHistorial("Rocky").obtenerTamanio(), "(esperado: 1)");
console.log("9. Atención de Nala:", registro.obtenerHistorial("Nala").aArreglo().map((a) => a.motivo), "(esperado: [ 'Desparasitación' ])");
const { catalogo, listarCatalogo, contarServicios, profundidad, buscarServicio, rutaDeServicio, buscarCategoria, precioPaquete, pesos } = require("./src/dominio/catalogo");
const { ejecutarSimulacion, promedio, aHora } = require("./src/simulacion");

const titulo = (n, t) => console.log(`\n${"=".repeat(60)}\n  ${n}. ${t}\n${"=".repeat(60)}`);
const historial = (registro, m) => registro.obtenerHistorial(m).aArreglo().map((a) => a.motivo);

titulo(1, "CATÁLOGO JERÁRQUICO");
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)} · Niveles: ${profundidad(catalogo)}`);

titulo(2, "SIMULACIÓN DE URGENCIAS");
const { resultados, recepcion, registro, editor } = ejecutarSimulacion();
console.log("Orden  Mascota  Tipo      Llegada  Inicio  Espera");
for (const r of resultados) {
    console.log(`${r.orden}      ${r.mascota.padEnd(8)} ${r.tipo.padEnd(9)} ${aHora(r.llegada)}    ${aHora(r.inicio)}   ${r.espera} min`);
}
console.log("\nEspera promedio urgencias:", promedio(resultados, "urgencia").toFixed(2), "min");
console.log("Espera promedio generales:", promedio(resultados, "general").toFixed(2), "min");
if (recepcion.llamarSiguiente() === null) console.log("\nSala de espera vacía: no hay turnos por llamar.");

titulo(3, "CORRECCIÓN CON DESHACER Y REHACER");
editor.agregar("Rocky", { fecha: "19/12", motivo: "Consulta registrada por error", veterinario: "Dra. Ríos", costo: 60000 });
console.log("Registro en la mascota equivocada → Rocky:", historial(registro, "Rocky"));
editor.deshacer();
console.log("deshacer →", historial(registro, "Rocky"));
editor.rehacer();
console.log("rehacer  →", historial(registro, "Rocky"));
editor.deshacer();
console.log("deshacer →", historial(registro, "Rocky"), "(queda como debe)");

titulo(4, "HISTORIALES FINALES");
let total = 0;
for (const mascota of registro.historiales.keys()) {
    const lista = registro.obtenerHistorial(mascota);
    total += lista.obtenerTamanio();
    lista.recorrer((a) => console.log(`  ${mascota.padEnd(6)} ${a.fecha}  ${a.motivo}  ${pesos(a.costo)}`));
}
console.log(`\nAtenciones registradas: ${total}`);

titulo(5, "BÚSQUEDA DE UN SERVICIO, SU RUTA Y EL PAQUETE");
const ruta = rutaDeServicio(catalogo, "Gata");
const cat = buscarCategoria(catalogo, ruta[ruta.length - 2]);
const s = buscarServicio(catalogo, "Gata");
console.log(`Servicio: ${s.nombre} — ${pesos(s.precio)}`);
console.log(`Ruta:     ${ruta.join(" › ")}`);
console.log(`Paquete de "${cat.nombre}" (10 % de descuento una vez): ${pesos(precioPaquete(cat))}`);
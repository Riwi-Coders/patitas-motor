const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const Nodo = require("../src/estructuras/Nodo");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const cat = require("../src/dominio/catalogo");
const { simular, llegadas, promedio } = require("../src/simulacion");

let fallas = 0;
function verificar(nombre, real, esperado) {
    const ok = JSON.stringify(real) === JSON.stringify(esperado);
    if (!ok) fallas++;
    console.log(`${ok ? "OK   " : "FALLA"} ${nombre}${ok ? "" : `  → esperado ${JSON.stringify(esperado)}, real ${JSON.stringify(real)}`}`);
}
const at = (m, c = 0) => ({ fecha: "01/01", motivo: m, veterinario: "Dra. Ríos", costo: c });
const motivos = (l) => l.aArreglo().map((a) => a.motivo);

console.log("--- Nodo ---");
const n = new Nodo(at("A"));
verificar("normal: guarda dato y siguiente null", [n.dato.motivo, n.siguiente], ["A", null]);
n.siguiente = new Nodo(at("B"));
n.siguiente = null;
verificar("borde: cortar el enlace deja siguiente en null", n.siguiente, null);

console.log("--- ListaEnlazada ---");
let l = new ListaEnlazada();
l.agregarAlFinal(at("A", 10)); l.agregarAlFinal(at("B", 20)); l.agregarAlInicio(at("C", 30));
verificar("normal: orden y tamaño", [motivos(l), l.obtenerTamanio()], [["C", "A", "B"], 3]);
verificar("normal: eliminar del medio", [l.eliminar((a) => a.motivo === "A").motivo, motivos(l)], ["A", ["C", "B"]]);
verificar("normal: recursivas = iterativas", [l.tamanioRecursivo(), l.costoTotalRecursivo()], [2, 50]);
l = new ListaEnlazada();
verificar("borde: lista vacía", [l.eliminar(() => true), l.buscar(() => true), l.estaVacia()], [null, null, true]);
l.agregarAlFinal(at("Único")); l.eliminar(() => true);
verificar("borde: quitar el único deja cabeza y cola en null", [l.cabeza, l.cola, l.obtenerTamanio()], [null, null, 0]);

console.log("--- Cola ---");
const c = new Cola();
["Lola", "Toby", "Mía"].forEach((m) => c.encolar({ mascota: m }));
verificar("normal: sale el más antiguo", [c.desencolar().mascota, c.verFrente().mascota, c.tamanio()], ["Lola", "Toby", 2]);
const c2 = new Cola();
verificar("borde: vacía", [c2.desencolar(), c2.verFrente()], [null, null]);
c2.encolar({ mascota: "X" }); c2.desencolar();
verificar("borde: al sacar el último, frente y final son null", [c2.frente, c2.final], [null, null]);

console.log("--- Pila ---");
const p = new Pila();
p.apilar(1); p.apilar(2); p.apilar(3);
verificar("normal: LIFO", [p.desapilar(), p.desapilar(), p.tamanio()], [3, 2, 1]);
verificar("borde: pila vacía", [new Pila().desapilar(), new Pila().verTope()], [null, null]);

console.log("--- RegistroClinico ---");
const r = new RegistroClinico();
r.registrarAtencion("Lola", at("Vacunación anual", 85000)); r.registrarAtencion("Lola", at("Control", 40000));
verificar("normal: costo y vacunación", [r.costoTotal("Lola"), r.ultimaVacunacion("Lola").motivo], [125000, "Vacunación anual"]);
r.registrarAtencion("Mía", at("Posquirúrgico", 0));
verificar("borde: costo 0 cuenta y no hay vacuna", [r.obtenerHistorial("Mía").obtenerTamanio(), r.ultimaVacunacion("Mía")], [1, null]);

console.log("--- Recepcion y simulación ---");
const rec = new Recepcion();
rec.registrarLlegada({ mascota: "Max", tipo: "general" }); rec.registrarLlegada({ mascota: "Luna", tipo: "urgencia" });
verificar("normal: urgencia primero", [rec.llamarSiguiente().mascota, rec.llamarSiguiente().mascota], ["Luna", "Max"]);
verificar("borde: sala vacía", rec.llamarSiguiente(), null);
const res = simular(llegadas).resultados;
verificar("normal: orden del sábado", res.map((x) => x.mascota), ["Toby", "Luna", "Kira", "Rocky", "Max", "Simón", "Nala"]);
verificar("normal: promedios", [promedio(res, "urgencia").toFixed(2), promedio(res, "general")], ["8.33", 58.75]);

console.log("--- Editor ---");
const reg = new RegistroClinico(); const ed = new Editor(reg);
const [A, B] = [at("A"), at("B")];
ed.agregar("Rex", A); ed.agregar("Rex", B); ed.eliminar("Rex", (a) => a === A); ed.deshacer();
verificar("normal: deshacer devuelve A a su lugar", motivos(reg.obtenerHistorial("Rex")), ["A", "B"]);
verificar("borde: pilas vacías", [new Editor(new RegistroClinico()).deshacer(), new Editor(new RegistroClinico()).rehacer()], [false, false]);

console.log("--- Catálogo ---");
verificar("normal: 9 servicios y 3 niveles", [cat.contarServicios(cat.catalogo), cat.profundidad(cat.catalogo)], [9, 3]);
verificar("normal: ruta a Gata", cat.rutaDeServicio(cat.catalogo, "Gata").join(" › "), "Patitas › Cirugías › Esterilización › Gata");
verificar("normal: paquete Cirugías", cat.precioPaquete(cat.buscarCategoria(cat.catalogo, "Cirugías")), 702000);
verificar("borde: servicio inexistente", cat.buscarServicio(cat.catalogo, "Peluquería"), null);
verificar("borde: categoría vacía", [cat.contarServicios(cat.categoria("V")), cat.profundidad(cat.categoria("V"))], [0, 1]);

console.log(fallas === 0 ? "\nTodo OK" : `\n${fallas} FALLA(S)`);
process.exitCode = fallas ? 1 : 0;
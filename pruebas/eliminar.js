const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function crear(...motivos) {
    const l = new ListaEnlazada();
    motivos.forEach((m) => l.agregarAlFinal({ motivo: m }));
    return l;
}
function mostrar(titulo, devuelto, lista) {
    console.log(titulo);
    console.log("  devuelve:", devuelto);
    console.log("  orden:", lista.aArreglo().map((a) => a.motivo));
    console.log("  cabeza:", lista.cabeza ? lista.cabeza.dato.motivo : null);
    console.log("  cola:", lista.cola ? lista.cola.dato.motivo : null);
    console.log("  cola.siguiente:", lista.cola ? lista.cola.siguiente : null);
    console.log("  tamaño:", lista.obtenerTamanio());
}
const es = (m) => (a) => a.motivo === m;

let l = crear();
mostrar("1. Eliminar en vacía (esperado: null / [] / null / null / 0)", l.eliminar(es("A")), l);

l = crear("A");
mostrar("2. Quitar el único (esperado: A / [] / null / null / 0)", l.eliminar(es("A")), l);

l = crear("A", "B", "C");
mostrar("3. Quitar la cabeza (esperado: A / B,C / cabeza B / cola C / 2)", l.eliminar(es("A")), l);

l = crear("A", "B", "C");
mostrar("4. Quitar la cola (esperado: C / A,B / cola B / cola.siguiente null / 2)", l.eliminar(es("C")), l);

l = crear("A", "B", "C");
mostrar("5. Dato ausente (esperado: null / A,B,C / tamaño 3)", l.eliminar(es("Z")), l);

l = crear("A", "B");
const ok = l.insertarDespuesDe(es("B"), { motivo: "C" });
mostrar("6. Insertar después de la cola (esperado: true / A,B,C / cola C / 3)", ok, l);
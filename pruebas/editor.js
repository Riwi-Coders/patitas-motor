const Pila = require("../src/estructuras/Pila");
const Editor = require("../src/dominio/Editor");
const RegistroClinico = require("../src/dominio/RegistroClinico");

const p = new Pila();
console.log("Pila vacía:", p.desapilar(), p.verTope(), "(esperado: null null)");
p.apilar("a"); p.apilar("b"); p.apilar("c");
console.log("LIFO:", p.desapilar(), p.desapilar(), p.desapilar(), "(esperado: c b a)");

const registro = new RegistroClinico();
const editor = new Editor(registro);
const A = { motivo: "A", costo: 0 }, B = { motivo: "B", costo: 0 }, C = { motivo: "C", costo: 0 };

const paso = (n, accion, esperado) => {
    accion();
    const l = registro.obtenerHistorial("Lola");
    const h = l ? l.aArreglo().map((a) => a.motivo).join(",") : "";
    console.log(`Paso ${n}: [${h}] deshacer=${editor.pilaDeshacer.tamanio()} rehacer=${editor.pilaRehacer.tamanio()}   (esperado: ${esperado})`);
};

paso(1, () => editor.agregar("Lola", A), "[A] 1/0");
paso(2, () => editor.agregar("Lola", B), "[A,B] 2/0");
paso(3, () => editor.eliminar("Lola", (a) => a === A), "[B] 3/0");
paso(4, () => editor.deshacer(), "[A,B] 2/1");
paso(5, () => editor.deshacer(), "[A] 1/2");
paso(6, () => editor.rehacer(), "[A,B] 2/1");
paso(7, () => editor.agregar("Lola", C), "[A,B,C] 3/0");
paso(8, () => editor.rehacer(), "[A,B,C] 3/0");

const vacio = new Editor(new RegistroClinico());
console.log("Deshacer y rehacer con pilas vacías:", vacio.deshacer(), vacio.rehacer(), "(esperado: false false)");
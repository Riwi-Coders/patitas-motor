const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

const l = new ListaEnlazada();
for (let i = 0; i < 100000; i++) l.agregarAlFinal({ motivo: "M" + i, costo: 1 });

console.log("Tamaño almacenado:", l.obtenerTamanio());
try {
    console.log("tamanioRecursivo:", l.tamanioRecursivo());
} catch (e) {
    console.log("tamanioRecursivo falló:", e.constructor.name, "-", e.message);
}
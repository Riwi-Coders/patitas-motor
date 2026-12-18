const ListaEnlazada = require("./estructuras/ListaEnlazada");

const N = 5000;
const l = new ListaEnlazada();
for (let i = 0; i < N; i++) l.agregarAlFinal({ motivo: "M" + i, costo: 1 });

function medir(nombre, fn) {
    console.time(nombre);
    for (let k = 0; k < 1000; k++) fn();
    console.timeEnd(nombre);
}

medir("Tamaño almacenado x1000   ", () => l.obtenerTamanio());
medir("Costo iterativo x1000     ", () => { let s = 0; l.recorrer((a) => { s += a.costo; }); return s; });
medir("Costo recursivo x1000     ", () => l.costoTotalRecursivo());
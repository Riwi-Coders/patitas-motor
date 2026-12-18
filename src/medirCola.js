const Cola = require("./estructuras/Cola");

const N = 100000;
const turnos = Array.from({ length: N }, (_, i) => ({ mascota: "M" + i }));

function medir(nombre, fn) {
    console.time(nombre);
    fn();
    console.timeEnd(nombre);
}

const cola = new Cola();
medir("Nodos   - encolar   ", () => { for (let i = 0; i < N; i++) cola.encolar(turnos[i]); });
medir("Nodos   - desencolar", () => { for (let i = 0; i < N; i++) cola.desencolar(); });

const arr = [];
medir("Arreglo - push      ", () => { for (let i = 0; i < N; i++) arr.push(turnos[i]); });
medir("Arreglo - shift     ", () => { for (let i = 0; i < N; i++) arr.shift(); });
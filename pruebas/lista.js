const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function mostrar(titulo, lista) {
    console.log(titulo);
    console.log("  orden:", lista.aArreglo().map((a) => a.motivo));
    console.log("  cabeza:", lista.cabeza ? lista.cabeza.dato.motivo : null);
    console.log("  cola:", lista.cola ? lista.cola.dato.motivo : null);
    console.log("  tamaño:", lista.obtenerTamanio());
}

const A = { motivo: "A", costo: 10 };
const B = { motivo: "B", costo: 20 };
const C = { motivo: "C", costo: 30 };

// 1. Inicio en lista vacía
let lista = new ListaEnlazada();
lista.agregarAlInicio(A);
mostrar("1. Inicio, lista vacía (esperado: A / cabeza A / cola A / 1)", lista);

// 2. Inicio con un nodo
lista = new ListaEnlazada();
lista.agregarAlFinal(A);
lista.agregarAlInicio(B);
mostrar("2. Inicio, un nodo (esperado: B,A / cabeza B / cola A / 2)", lista);

// 3. Inicio con varios
lista = new ListaEnlazada();
lista.agregarAlFinal(A);
lista.agregarAlFinal(B);
lista.agregarAlInicio(C);
mostrar("3. Inicio, varios (esperado: C,A,B / cabeza C / cola B / 3)", lista);

// 4. Final en lista vacía
lista = new ListaEnlazada();
lista.agregarAlFinal(A);
mostrar("4. Final, lista vacía (esperado: A / cabeza A / cola A / 1)", lista);

// 5. Final con un nodo
lista = new ListaEnlazada();
lista.agregarAlFinal(A);
lista.agregarAlFinal(B);
mostrar("5. Final, un nodo (esperado: A,B / cabeza A / cola B / 2)", lista);

// 6. Final con varios
lista = new ListaEnlazada();
lista.agregarAlFinal(A);
lista.agregarAlFinal(B);
lista.agregarAlFinal(C);
mostrar("6. Final, varios (esperado: A,B,C / cabeza A / cola C / 3)", lista);

// recorrer con callback: sumar costos
let total = 0;
lista.recorrer((a) => { total += a.costo; });
console.log("Costo total con recorrer:", total, "(esperado: 60)");
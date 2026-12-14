const Nodo = require("../src/Nodo");

const vacunacion = new Nodo({
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
});

const controlPeso = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

const limpiezaDental = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Conectar los nodos
vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;

const cabeza = vacunacion;

// Recorrer la cadena
function recorrerAtenciones(cabeza) {
    let actual = cabeza;
    let costoTotal = 0;

    while (actual !== null) {
        console.log(actual.dato.motivo);
        costoTotal += actual.dato.costo;
        actual = actual.siguiente;
    }

    console.log("Costo total:", costoTotal);
}

// Prueba 1: cadena completa
console.log("\n--- Cadena completa ---");
recorrerAtenciones(cabeza);

// Prueba 2: romper un enlace
controlPeso.siguiente = null;

console.log("\n--- Cadena interrumpida ---");
recorrerAtenciones(cabeza);

// Prueba 3: recuperar el enlace
controlPeso.siguiente = limpiezaDental;

console.log("\n--- Cadena restaurada ---");
recorrerAtenciones(cabeza);
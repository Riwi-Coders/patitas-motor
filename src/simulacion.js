const RegistroClinico = require("./dominio/RegistroClinico");
const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");

const DURACION = 20; // minutos por atención, un solo consultorio

const aMinutos = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    return h * 60 + m;
};
const aHora = (min) =>
    `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

const llegadas = [
    { mascota: "Toby",  tutor: "Carlos", llegada: aMinutos("08:00"), motivo: "Revisión",         tipo: "general" },
    { mascota: "Max",   tutor: "Andrea", llegada: aMinutos("08:05"), motivo: "Vacunación",       tipo: "general" },
    { mascota: "Luna",  tutor: "Julián", llegada: aMinutos("08:10"), motivo: "Intoxicación",     tipo: "urgencia" },
    { mascota: "Simón", tutor: "Marta",  llegada: aMinutos("08:20"), motivo: "Control de peso",  tipo: "general" },
    { mascota: "Kira",  tutor: "Pedro",  llegada: aMinutos("08:25"), motivo: "Herida",           tipo: "urgencia" },
    { mascota: "Nala",  tutor: "Sofía",  llegada: aMinutos("08:40"), motivo: "Desparasitación",  tipo: "general" },
    { mascota: "Rocky", tutor: "Luis",   llegada: aMinutos("09:00"), motivo: "Golpe de calor",   tipo: "urgencia" },
];

function simular(lista, alTerminar = () => {}) {
    const recepcion = new Recepcion();
    const resultados = [];
    let i = 0;      // próxima llegada por incorporar
    let reloj = 0;  // minuto en que el consultorio queda libre

    while (i < lista.length || recepcion.hayEspera()) {
        // Si nadie espera, el reloj salta a la próxima llegada
        if (!recepcion.hayEspera()) reloj = Math.max(reloj, lista[i].llegada);

        // Entran todos los que llegaron hasta este minuto, INCLUIDO este minuto
        while (i < lista.length && lista[i].llegada <= reloj) {
            recepcion.registrarLlegada(lista[i]);
            i++;
        }

        const turno = recepcion.llamarSiguiente();
        const r = {
            orden: resultados.length + 1,
            mascota: turno.mascota,
            motivo: turno.motivo,
            tipo: turno.tipo,
            llegada: turno.llegada,
            inicio: reloj,
            espera: reloj - turno.llegada,
        };
        resultados.push(r);
        alTerminar(r);
        reloj += DURACION;
    }
    return { resultados, recepcion };
}

function promedio(resultados, tipo) {
    const g = resultados.filter((r) => r.tipo === tipo);
    return g.reduce((s, r) => s + r.espera, 0) / g.length;
}

if (require.main === module) {
    const { resultados, recepcion, registro } = ejecutarSimulacion();

    console.log("Orden  Mascota  Tipo      Llegada  Inicio  Espera");
    for (const r of resultados) {
        console.log(`${r.orden}      ${r.mascota.padEnd(8)} ${r.tipo.padEnd(9)} ${aHora(r.llegada)}    ${aHora(r.inicio)}   ${r.espera} min`);
    }
    console.log("\nEspera promedio urgencias:", promedio(resultados, "urgencia").toFixed(2), "min");
    console.log("Espera promedio generales:", promedio(resultados, "general").toFixed(2), "min");

    if (recepcion.llamarSiguiente() === null) {
        console.log("\nSala de espera vacía: no hay turnos por llamar.");
    }

    console.log("\nHISTORIALES ACTUALIZADOS");
    for (const mascota of registro.historiales.keys()) {
        const lista = registro.obtenerHistorial(mascota);
        lista.recorrer((a) => console.log(`  ${mascota.padEnd(6)} ${a.fecha}  ${a.motivo}  ${a.costo.toLocaleString("es-CO")} COP`));
    }
}

// Cada atención terminada pasa por el Editor. Con conError se registra una en la
// mascota equivocada (Nala → Rocky), se deshace y se registra en la correcta.
function ejecutarSimulacion({ conError = true } = {}) {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    const alTerminar = (r) => {
        const atencion = {
            fecha: "19/12",
            motivo: r.motivo,
            veterinario: "Dra. Ríos",
            costo: r.tipo === "urgencia" ? 120000 : 60000,
        };
        if (conError && r.mascota === "Nala") {
            editor.agregar("Rocky", atencion);   // error: mascota equivocada
            editor.deshacer();                   // se retira antes de guardar la correcta
        }
        editor.agregar(r.mascota, atencion);
    };

    const { resultados, recepcion } = simular(llegadas, alTerminar);
    return { resultados, recepcion, registro, editor };
}

module.exports = { simular, ejecutarSimulacion, llegadas, promedio, aHora, aMinutos };
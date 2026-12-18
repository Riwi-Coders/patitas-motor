const servicio = (nombre, precio) => ({ nombre, precio });
const categoria = (nombre, servicios = [], subcategorias = []) => ({ nombre, servicios, subcategorias });

const catalogo = categoria("Patitas", [], [
    categoria("Consultas", [servicio("Consulta general", 50000), servicio("Consulta a domicilio", 90000)], [
        categoria("Especializada", [servicio("Dermatología", 110000), servicio("Cardiología", 140000)]),
    ]),
    categoria("Cirugías", [], [
        categoria("Esterilización", [servicio("Gata", 280000), servicio("Perra", 350000)]),
        categoria("Limpieza dental", [servicio("Con anestesia", 150000)]),
    ]),
    categoria("Vacunas", [servicio("Triple felina", 85000), servicio("Antirrábica", 45000)]),
]);

const pesos = (n) => `${n.toLocaleString("es-CO")} COP`;

// Caso base: categoría sin hijas. Reducción: cada subcategoría. Combinación: propios + suma de hijas.
function contarServicios(cat) {
    let total = cat.servicios.length;
    for (const hija of cat.subcategorias) total += contarServicios(hija);
    return total;
}

// Caso base: sin hijas. Reducción: bajar un nivel (nivel + 1). Combinación: imprimir en orden.
function listarCatalogo(cat, nivel = 0) {
    const sangria = "  ".repeat(nivel);
    console.log(`${sangria}${cat.nombre}`);
    for (const s of cat.servicios) console.log(`${sangria}  - ${s.nombre} (${pesos(s.precio)})`);
    for (const hija of cat.subcategorias) listarCatalogo(hija, nivel + 1);
}

// Caso base: sin hijas = 1 nivel. Combinación: 1 + la mayor profundidad de las hijas.
function profundidad(cat) {
    if (cat.subcategorias.length === 0) return 1;
    let mayor = 0;
    for (const hija of cat.subcategorias) mayor = Math.max(mayor, profundidad(hija));
    return 1 + mayor;
}

module.exports = { catalogo, servicio, categoria, pesos, contarServicios, listarCatalogo, profundidad };
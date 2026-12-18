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

function buscarServicio(cat, nombre) {
    const propio = cat.servicios.find((s) => s.nombre === nombre);
    if (propio) return propio;
    for (const hija of cat.subcategorias) {
        const encontrado = buscarServicio(hija, nombre);
        if (encontrado !== null) return encontrado;   // se propaga de inmediato
    }
    return null;
}

function rutaDeServicio(cat, nombre) {
    if (cat.servicios.some((s) => s.nombre === nombre)) return [cat.nombre, nombre];
    for (const hija of cat.subcategorias) {
        const camino = rutaDeServicio(hija, nombre);
        if (camino !== null) return [cat.nombre, ...camino];   // antepone su nombre
    }
    return null;
}

function buscarCategoria(cat, nombre) {
    if (cat.nombre === nombre) return cat;
    for (const hija of cat.subcategorias) {
        const r = buscarCategoria(hija, nombre);
        if (r !== null) return r;
    }
    return null;
}

function sumaPrecios(cat) {
    let total = 0;
    for (const s of cat.servicios) total += s.precio;
    for (const hija of cat.subcategorias) total += sumaPrecios(hija);
    return total;
}

// El 10 % se aplica UNA sola vez, al final, sobre toda la rama.
function precioPaquete(cat) {
    return Math.round(sumaPrecios(cat) * 0.9);
}

// Contraste incorrecto: descuenta en cada nivel.
function precioPaqueteMalDescontado(cat) {
    let total = 0;
    for (const s of cat.servicios) total += s.precio;
    for (const hija of cat.subcategorias) total += precioPaqueteMalDescontado(hija);
    return Math.round(total * 0.9);
}

function serviciosEnRango(cat, minimo, maximo) {
    const r = cat.servicios.filter((s) => s.precio >= minimo && s.precio <= maximo);
    for (const hija of cat.subcategorias) r.push(...serviciosEnRango(hija, minimo, maximo));
    return r;
}

module.exports = {
    catalogo, servicio, categoria, pesos,
    contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, buscarCategoria,
    precioPaquete, precioPaqueteMalDescontado, serviciosEnRango,
};
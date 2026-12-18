const {
    catalogo, servicio, categoria, contarServicios, listarCatalogo, profundidad,
    buscarServicio, rutaDeServicio, buscarCategoria,
    precioPaquete, precioPaqueteMalDescontado, serviciosEnRango,
} = require("../src/dominio/catalogo");

console.log("1. Servicios:", contarServicios(catalogo), "(esperado: 9)");
console.log("2. Niveles:", profundidad(catalogo), "(esperado: 3)");
console.log("3. Categoría vacía:", contarServicios(categoria("Vacía")), profundidad(categoria("Vacía")), "(esperado: 0 1)");

const ampliado = structuredClone(catalogo);
ampliado.subcategorias[0].subcategorias[0].subcategorias.push(
    categoria("Oftalmología", [servicio("Examen de fondo de ojo", 120000)])
);
console.log("4. Con Oftalmología:", contarServicios(ampliado), profundidad(ampliado), "(esperado: 10 4)");
listarCatalogo(ampliado);

const cirugias = buscarCategoria(catalogo, "Cirugías");
console.log("5. Gata:", buscarServicio(catalogo, "Gata"), "(esperado: { nombre: 'Gata', precio: 280000 })");
console.log("6. Ruta:", rutaDeServicio(catalogo, "Gata").join(" › "), "(esperado: Patitas › Cirugías › Esterilización › Gata)");
console.log("7. Peluquería:", buscarServicio(catalogo, "Peluquería"), "(esperado: null)");
console.log("8. Paquete Cirugías:", precioPaquete(cirugias), "(esperado: 702000)");
console.log("9. Mal descontado:", precioPaqueteMalDescontado(cirugias), "(esperado: 631800)");
console.log("10. Rango 80.000-150.000:", serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre),
    "\n    (esperado: Consulta a domicilio, Dermatología, Cardiología, Con anestesia, Triple felina)");
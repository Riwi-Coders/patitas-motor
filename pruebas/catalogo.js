const { catalogo, servicio, categoria, contarServicios, listarCatalogo, profundidad } = require("../src/catalogo");

console.log("1. Servicios:", contarServicios(catalogo), "(esperado: 9)");
console.log("2. Niveles:", profundidad(catalogo), "(esperado: 3)");
console.log("3. Categoría vacía:", contarServicios(categoria("Vacía")), profundidad(categoria("Vacía")), "(esperado: 0 1)");

const ampliado = structuredClone(catalogo);
ampliado.subcategorias[0].subcategorias[0].subcategorias.push(
    categoria("Oftalmología", [servicio("Examen de fondo de ojo", 120000)])
);
console.log("4. Con Oftalmología:", contarServicios(ampliado), profundidad(ampliado), "(esperado: 10 4)");
listarCatalogo(ampliado);
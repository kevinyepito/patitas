const assert = require("node:assert/strict");

const {
    catalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/catalogo");

// Búsqueda de un servicio.
assert.equal(
    buscarServicio(catalogo, "Consulta general").precio,
    60000
);

assert.equal(
    buscarServicio(catalogo, "Gata").precio,
    280000
);

assert.equal(
    buscarServicio(catalogo, "Peluquería"),
    null
);

// Ruta completa.
assert.deepEqual(
    rutaDeServicio(catalogo, "Gata"),
    ["Patitas", "Cirugías", "Esterilización", "Gata"]
);

assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);

// Precio del paquete de Cirugías.
const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

assert.equal(precioPaquete(cirugias), 702000);

// Servicios entre $80.000 y $150.000.
const rango = serviciosEnRango(catalogo, 80000, 150000);

assert.equal(rango.length, 5);

console.log("Búsqueda, rutas, paquetes y rangos: OK.");

console.log(
    "Paquete de Cirugías: $",
    precioPaquete(cirugias).toLocaleString("es-CO")
);

console.log("Servicios encontrados en el rango:");

rango.forEach(servicio => {
    console.log(
        `${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
    );
});
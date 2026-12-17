const assert = require("node:assert/strict");

const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
} = require("../src/catalogo");

// Catálogo original.
assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);

console.log("Catálogo original: 9 servicios.");
console.log("Profundidad original: 3 niveles.");

// Agregar una subcategoría dentro de Especializada.
const especializada = catalogo.subcategorias[0].subcategorias[0];

especializada.subcategorias.push({
    nombre: "Oftalmología",
    servicios: [
        { nombre: "Examen ocular", precio: 95000 }
    ],
    subcategorias: []
});

// Comprobar que las funciones se actualizan sin modificarlas.
assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);

console.log("\nCatálogo actualizado:");
listarCatalogo(catalogo);

console.log("\nPruebas del MiniReto 9 completadas.");
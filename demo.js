const {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    sumarServicios,
    precioPaquete,
    serviciosEnRango
} = require("./src/dominio/catalogo");

const Editor = require("./src/dominio/Editor");

console.log("\n==================================");
console.log(" PATITAS - MOTOR CLÍNICO v1.0");
console.log("==================================");

// 1. Catálogo de servicios.
console.log("\n1. CATÁLOGO DE SERVICIOS");

listarCatalogo(catalogo);

// 2. Simulación de la mañana.
console.log("\n2. SIMULACIÓN DE LA MAÑANA");

require("./src/simulacion");

// 3. Corrección con deshacer y rehacer.
console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");

const editor = new Editor();

editor.agregar("Lola", {
    motivo: "Consulta general",
    costo: 60000
});

console.log("Atención agregada.");

editor.deshacer();
console.log("Acción deshecha.");

editor.rehacer();
console.log("Acción rehecha.");

// 4. Historiales finales de la demostración.
console.log("\n4. HISTORIALES CLÍNICOS");

editor.registro.recorrerHistoriales((mascota, historial) => {
    console.log(`\n${mascota}:`);

    historial.recorrer(atencion => {
        console.log(
            `- ${atencion.motivo}: $${Number(atencion.costo ?? 0).toLocaleString("es-CO")}`
        );
    });
});

// 5. Búsqueda, ruta y paquete.
console.log("\n5. BÚSQUEDA Y FACTURACIÓN");

const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");

console.log("Servicio:", servicio.nombre);
console.log("Ruta:", ruta.join(" > "));
console.log(
    "Precio:",
    `$${servicio.precio.toLocaleString("es-CO")}`
);

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === "Cirugías"
);

console.log(
    "Paquete de Cirugías con descuento:",
    `$${precioPaquete(cirugias).toLocaleString("es-CO")}`
);

console.log("\n==================================");
console.log(" DEMOSTRACIÓN FINALIZADA");
console.log("==================================");
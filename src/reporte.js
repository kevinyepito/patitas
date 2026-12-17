const RegistroClinico = require("./RegistroClinico");

const registro = new RegistroClinico();

const datos = [
    ["Lola", { fecha: "02/02", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Lola", { fecha: "15/03", motivo: "Control de peso", veterinario: "Dr. Gómez", costo: 40000 }],
    ["Lola", { fecha: "20/05", motivo: "Limpieza dental", veterinario: "Dra. Ríos", costo: 150000 }],
    ["Toby", { fecha: "10/01", motivo: "Consulta por cojera", veterinario: "Dr. Gómez", costo: 60000 }],
    ["Toby", { fecha: "12/01", motivo: "Radiografía de pata", veterinario: "Dr. Gómez", costo: 120000 }],
    ["Toby", { fecha: "05/04", motivo: "Vacunación anual", veterinario: "Dra. Ríos", costo: 85000 }],
    ["Mía", { fecha: "18/02", motivo: "Esterilización", veterinario: "Dra. Ríos", costo: 280000 }],
    ["Mía", { fecha: "25/02", motivo: "Control posquirúrgico", veterinario: "Dra. Ríos", costo: 0 }]
];

for (const [mascota, atencion] of datos) {
    registro.registrarAtencion(mascota, atencion);
}

const formatoCOP = valor => `$${valor.toLocaleString("es-CO")}`;

console.log("========== MOTOR PATITAS v0.1 ==========");

registro.recorrerHistoriales((mascota, historial) => {
    let total = 0;
    let cantidad = 0;

    console.log(`\\nHISTORIAL DE ${mascota.toUpperCase()}`);

    historial.recorrer(atencion => {
        cantidad++;
        total += atencion.costo;
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatoCOP(atencion.costo)}`
        );
    });

    const ultimaVacunacion = historial.buscar(atencion =>
        atencion.motivo.toLowerCase().includes("vacunación")
    );

    console.log(`Número de atenciones: ${cantidad}`);
    console.log(`Costo total: ${formatoCOP(total)}`);
    console.log(
        `Última vacunación: ${ultimaVacunacion ? `${ultimaVacunacion.fecha} - ${ultimaVacunacion.motivo}` : "Sin registro"}`
    );
});

const Recepcion = require("./Recepcion");
const Editor = require("./Editor");

const aMinutos = hora => {
    const [h, m] = hora.split(":").map(Number);
    return (h - 8) * 60 + m;
};

const aHora = minutos => {
    const total = 8 * 60 + minutos;
    const h = Math.floor(total / 60);
    const m = total % 60;

    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

// Llegadas de la mañana.
const llegadas = [
    { hora: "08:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: "08:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: "08:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "08:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: "08:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "08:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "09:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
].map(turno => ({
    ...turno,
    llegadaMin: aMinutos(turno.hora)
}));

const recepcion = new Recepcion();
const editor = new Editor();

const resultados = [];

let indiceLlegada = 0;
let actual = null;
let tiempo = 0;

// Simulación por eventos.
while (
    indiceLlegada < llegadas.length ||
    actual !== null ||
    recepcion.hayTurnosEsperando()
) {
    const proximaLlegada = indiceLlegada < llegadas.length
        ? llegadas[indiceLlegada].llegadaMin
        : Infinity;

    const finAtencion = actual
        ? actual.inicioMin + 20
        : Infinity;

    tiempo = Math.min(proximaLlegada, finAtencion);

    // Termina la atención actual.
    if (actual && finAtencion === tiempo) {
        const turno = actual;

        const atencion = {
            fecha: "Sábado",
            motivo: turno.motivo,
            veterinario: "Equipo médico",
            costo: 0,
            horaLlegada: turno.hora,
            horaAtencion: aHora(turno.inicioMin)
        };

        // Simular un error al registrar la atención de Luna.
        if (turno.mascota === "Luna") {
            console.log(
                "\nERROR DE RECEPCIÓN: la atención de Luna se asignó a Toby."
            );

            editor.agregar("Toby", {
                ...atencion,
                motivo: `${atencion.motivo} (registro equivocado)`
            });

            editor.deshacer();

            console.log(
                "Corrección: se deshizo el registro equivocado."
            );
        }

        // Registrar la atención en la mascota correcta.
        editor.agregar(turno.mascota, atencion);

        turno.horaFin = aHora(tiempo);

        resultados.push(turno);

        actual = null;
    }

    // Registrar las llegadas del momento.
    while (
        indiceLlegada < llegadas.length &&
        llegadas[indiceLlegada].llegadaMin === tiempo
    ) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }

    // Llamar al siguiente turno.
    if (actual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente) {
            siguiente.inicioMin = tiempo;
            siguiente.espera = tiempo - siguiente.llegadaMin;

            actual = siguiente;
        }
    }
}

// Validación de sala vacía.
if (recepcion.llamarSiguiente() === null) {
    console.log("\nSala de espera vacía: no hay turnos pendientes.");
}

// Reporte de atención.
console.log("\n========== REPORTE DE ATENCIÓN ==========");

console.log("Mascota | Tipo | Llegada | Atención | Espera");

for (const turno of resultados) {
    console.log(
        `${turno.mascota} | ${turno.tipo} | ${turno.hora} | ${aHora(turno.inicioMin)} | ${turno.espera} min`
    );
}

// Calcular promedios.
console.log("\nPROMEDIO DE ESPERA");

for (const tipo of ["Urgencia", "General"]) {
    const grupo = resultados.filter(
        turno => turno.tipo === tipo
    );

    const total = grupo.reduce(
        (suma, turno) => suma + turno.espera,
        0
    );

    const promedio = grupo.length
        ? total / grupo.length
        : 0;

    console.log(`${tipo}: ${promedio.toFixed(2)} minutos`);
}

// Mostrar historiales clínicos.
console.log("\n========== HISTORIALES ACTUALIZADOS ==========");

editor.registro.recorrerHistoriales((mascota, historial) => {
    console.log(`\n${mascota}:`);

    historial.recorrer(atencion => {
        console.log(
            `${atencion.horaAtencion} | ${atencion.motivo} | ${atencion.veterinario}`
        );
    });
});
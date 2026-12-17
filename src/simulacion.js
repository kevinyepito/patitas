const Recepcion = require("./Recepcion");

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

const resultados = [];

let indiceLlegada = 0;
let actual = null;
let tiempo = 0;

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

    // Finalizar la atención actual.
    if (actual && finAtencion === tiempo) {
        actual.horaFin = aHora(tiempo);
        resultados.push(actual);
        actual = null;
    }

    // Registrar las llegadas que ya ocurrieron.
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

// Reporte.
console.log("\n========== REPORTE DE ATENCIÓN ==========");

console.log("Mascota | Tipo | Llegada | Atención | Espera");

for (const turno of resultados) {
    console.log(
        `${turno.mascota} | ${turno.tipo} | ${turno.hora} | ${aHora(turno.inicioMin)} | ${turno.espera} min`
    );
}

// Promedios.
console.log("\nPROMEDIO DE ESPERA");

for (const tipo of ["Urgencia", "General"]) {
    const grupo = resultados.filter(turno => turno.tipo === tipo);

    const total = grupo.reduce(
        (suma, turno) => suma + turno.espera,
        0
    );

    const promedio = grupo.length ? total / grupo.length : 0;

    console.log(`${tipo}: ${promedio.toFixed(2)} minutos`);
}
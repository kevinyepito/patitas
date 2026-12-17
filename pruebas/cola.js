const assert = require("node:assert/strict");
const Cola = require("../src/Cola");

const cola = new Cola();

// Comprobar cola vacía.
assert.equal(cola.estaVacia(), true);
assert.equal(cola.desencolar(), null);
assert.equal(cola.verFrente(), null);

// Cinco turnos de prueba.
const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Luis",
        horaLlegada: "08:05",
        motivo: "Control"
    },
    {
        mascota: "Mía",
        tutor: "Sara",
        horaLlegada: "08:10",
        motivo: "Consulta"
    },
    {
        mascota: "Max",
        tutor: "Eva",
        horaLlegada: "08:15",
        motivo: "Revisión de piel"
    },
    {
        mascota: "Nala",
        tutor: "Tomás",
        horaLlegada: "08:20",
        motivo: "Desparasitación"
    }
];

// Encolar los cinco turnos.
turnos.forEach(turno => cola.encolar(turno));

assert.equal(cola.tamanio(), 5);
assert.equal(cola.verFrente().mascota, "Lola");

// Desencolar y comprobar el orden FIFO.
const salidas = [];

while (!cola.estaVacia()) {
    salidas.push(cola.desencolar().mascota);
}

assert.deepEqual(
    salidas,
    ["Lola", "Toby", "Mía", "Max", "Nala"]
);

assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.desencolar(), null);

console.log("Pruebas FIFO: cinco turnos atendidos en orden correcto.");

// Comparación de rendimiento con 100.000 elementos.
const cantidad = 100000;

// Cola enlazada: encolar.
console.time("Cola enlazada - encolar 100.000");

const colaMedicion = new Cola();

for (let i = 0; i < cantidad; i++) {
    colaMedicion.encolar({ id: i });
}

console.timeEnd("Cola enlazada - encolar 100.000");

// Cola enlazada: desencolar.
console.time("Cola enlazada - desencolar 100.000");

while (!colaMedicion.estaVacia()) {
    colaMedicion.desencolar();
}

console.timeEnd("Cola enlazada - desencolar 100.000");

// Arreglo: push.
console.time("Arreglo - push 100.000");

const arreglo = [];

for (let i = 0; i < cantidad; i++) {
    arreglo.push({ id: i });
}

console.timeEnd("Arreglo - push 100.000");

// Arreglo: shift.
console.time("Arreglo - shift 100.000");

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd("Arreglo - shift 100.000");
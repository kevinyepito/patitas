const Nodo = require("../src/Nodo");

const atencion1 = {
    fecha: "02/02",
    motivo: "Vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000
};

const atencion2 = {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
};

const atencion3 = {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
};

const nodo1 = new Nodo(atencion1);
const nodo2 = new Nodo(atencion2);
const nodo3 = new Nodo(atencion3);

// Enlace manual en orden cronológico.
nodo1.siguiente = nodo2;
nodo2.siguiente = nodo3;
const cabeza = nodo1;

console.log("HISTORIAL DE LOLA");
let actual = cabeza;
while (actual !== null) {
    const a = actual.dato;
    console.log(`${a.fecha} | ${a.motivo} | ${a.veterinario} | ${a.costo.toLocaleString("es-CO")}`);
    actual = actual.siguiente;
}

let total = 0;
actual = cabeza;
while (actual !== null) {
    total += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo total: $${total.toLocaleString("es-CO")}`);

// Demostración del enlace perdido, sin alterar el recorrido anterior.
nodo1.siguiente = null;
console.log("\\nRECORRIDO DESPUÉS DE PERDER EL PRIMER ENLACE");
actual = cabeza;
while (actual !== null) {
    console.log(actual.dato.motivo);
    actual = actual.siguiente;
}
console.log("Solo se alcanza el primer nodo: los demás siguen existiendo, pero ya no son accesibles desde cabeza.");

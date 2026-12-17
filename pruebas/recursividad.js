const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

function crearLista() {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal({
        mascota: "Lola",
        motivo: "Vacunación",
        costo: 100000
    });

    lista.agregarAlFinal({
        mascota: "Toby",
        motivo: "Consulta",
        costo: 75000
    });

    lista.agregarAlFinal({
        mascota: "Mía",
        motivo: "Revisión",
        costo: 80000
    });

    return lista;
}

// Probar con tres listas que representan historiales.
const historiales = [
    crearLista(),
    crearLista(),
    crearLista()
];

historiales.forEach((lista, indice) => {
    assert.equal(lista.obtenerTamanio(), 3);
    assert.equal(lista.tamanioRecursivo(), 3);

    assert.equal(lista.costoTotalRecursivo(), 255000);

    assert.equal(
        lista.buscar(dato => dato.mascota === "Toby").motivo,
        lista.buscarRecursivo(dato => dato.mascota === "Toby").motivo
    );

    console.log(`Historial ${indice + 1}: versiones iterativas y recursivas coinciden.`);
});

// Probar impresión inversa.
console.log("\nHistorial en orden inverso:");
historiales[0].imprimirAlReves();

// Crear 100.000 atenciones.
const grande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
    grande.agregarAlFinal({
        mascota: `Mascota ${i}`,
        costo: 1000
    });
}

console.log("\nTamaño iterativo:", grande.obtenerTamanio());

try {
    console.log(
        "Tamaño recursivo:",
        grande.tamanioRecursivo()
    );
} catch (error) {
    if (error instanceof RangeError) {
        console.log(
            "RangeError: Maximum call stack size exceeded."
        );
        console.log(
            "La recursión superó el límite de la pila de llamadas."
        );
    } else {
        throw error;
    }
}

console.log("\nPruebas recursivas completadas.");
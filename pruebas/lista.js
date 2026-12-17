const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

const verificar = (lista, esperado, descripcion) => {
    assert.deepEqual(lista.aArreglo(), esperado, descripcion);
    assert.equal(lista.obtenerTamanio(), esperado.length);
    assert.equal(lista.estaVacia(), esperado.length === 0);

    if (esperado.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.equal(lista.cabeza.dato, esperado[0]);
        assert.equal(lista.cola.dato, esperado[esperado.length - 1]);
        assert.equal(lista.cola.siguiente, null);
    }
};

const lista = new ListaEnlazada();
const A = "Atención A";
const B = "Atención B";
const C = "Atención C";

verificar(lista, [], "Caso 1: lista vacía");

lista.agregarAlFinal(A);
verificar(lista, [A], "Caso 2: agregar al final en lista vacía; cabeza y cola coinciden");

lista.agregarAlFinal(B);
verificar(lista, [A, B], "Caso 3: agregar al final con un nodo");

lista.agregarAlFinal(C);
verificar(lista, [A, B, C], "Caso 4: agregar al final con varios nodos");

const otra = new ListaEnlazada();
otra.agregarAlInicio(A);
verificar(otra, [A], "Caso 5: agregar al inicio en lista vacía");

otra.agregarAlInicio(B);
verificar(otra, [B, A], "Caso 6: agregar al inicio con un nodo");
otra.agregarAlInicio(C);
verificar(otra, [C, B, A], "Agregar al inicio con varios nodos");

let visitados = 0;
otra.recorrer(() => visitados++);
assert.equal(visitados, 3);

console.log("Todas las pruebas de inserción y recorrido pasaron.");

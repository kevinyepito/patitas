const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada");

const crearLista = () => {
    const lista = new ListaEnlazada();
    ["A", "B", "C"].forEach(valor => lista.agregarAlFinal({ id: valor }));
    return lista;
};

const verificar = (lista, ids) => {
    assert.deepEqual(lista.aArreglo().map(x => x.id), ids);
    assert.equal(lista.tamanio, ids.length);

    if (ids.length === 0) {
        assert.equal(lista.cabeza, null);
        assert.equal(lista.cola, null);
    } else {
        assert.equal(lista.cabeza.dato.id, ids[0]);
        assert.equal(lista.cola.dato.id, ids[ids.length - 1]);
        assert.equal(lista.cola.siguiente, null);
    }
};

// Buscar: encuentra y no encuentra.
const busqueda = crearLista();
assert.equal(busqueda.buscar(x => x.id === "B").id, "B");
assert.equal(busqueda.buscar(x => x.id === "Z"), null);

// Insertar después de la cola actual.
assert.equal(busqueda.insertarDespuesDe(x => x.id === "C", { id: "D" }), true);
verificar(busqueda, ["A", "B", "C", "D"]);

// Eliminar en lista vacía.
const vacia = new ListaEnlazada();
assert.equal(vacia.eliminar(x => x.id === "A"), null);
verificar(vacia, []);

// Eliminar el único nodo.
const unica = new ListaEnlazada();
unica.agregarAlFinal({ id: "A" });
assert.equal(unica.eliminar(x => x.id === "A").id, "A");
verificar(unica, []);

// Eliminar cabeza.
const cabeza = crearLista();
assert.equal(cabeza.eliminar(x => x.id === "A").id, "A");
verificar(cabeza, ["B", "C"]);

// Eliminar cola.
const cola = crearLista();
assert.equal(cola.eliminar(x => x.id === "C").id, "C");
verificar(cola, ["A", "B"]);

// Eliminar un nodo intermedio.
const medio = crearLista();
assert.equal(medio.eliminar(x => x.id === "B").id, "B");
verificar(medio, ["A", "C"]);

// Eliminar algo inexistente no modifica la lista.
const inexistente = crearLista();
assert.equal(inexistente.eliminar(x => x.id === "Z"), null);
verificar(inexistente, ["A", "B", "C"]);

console.log("Todas las pruebas de búsqueda, inserción y eliminación pasaron.");

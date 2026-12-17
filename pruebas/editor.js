const assert = require("node:assert/strict");
const Editor = require("../src/Editor");

const editor = new Editor();

const A = { id: "A", motivo: "Consulta A" };
const B = { id: "B", motivo: "Consulta B" };
const C = { id: "C", motivo: "Consulta C" };

const ids = () => {
    const historial = editor.registro.obtenerHistorial("Lola");

    return historial
        ? historial.aArreglo().map(atencion => atencion.id)
        : [];
};

const estado = (esperado, paso) => {
    assert.deepEqual(ids(), esperado, paso);
};

// 1. Agregar A.
editor.agregar("Lola", A);
estado(["A"], "Agregar A");

// 2. Agregar B.
editor.agregar("Lola", B);
estado(["A", "B"], "Agregar B");

// 3. Eliminar A.
editor.eliminar("Lola", dato => dato.id === "A");
estado(["B"], "Eliminar A");

// 4. Deshacer la eliminación.
editor.deshacer();
estado(["A", "B"], "Deshacer eliminación");

// 5. Deshacer agregar B.
editor.deshacer();
estado(["A"], "Deshacer agregar B");

// 6. Rehacer agregar B.
editor.rehacer();
estado(["A", "B"], "Rehacer agregar B");

// 7. Agregar C.
editor.agregar("Lola", C);
estado(["A", "B", "C"], "Agregar C");

// 8. Rehacer no debe hacer nada.
assert.equal(editor.rehacer(), null);
estado(["A", "B", "C"], "Rehacer después de acción nueva");

// Comprobar pilas vacías.
const editorVacio = new Editor();

assert.equal(editorVacio.deshacer(), null);
assert.equal(editorVacio.rehacer(), null);

console.log("Pruebas de deshacer/rehacer completadas.");
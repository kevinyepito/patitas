const assert = require("node:assert/strict");

const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");

const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");

const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require("../src/dominio/catalogo");

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(`OK - ${nombre}`);
    } catch (error) {
        console.log(`FALLA - ${nombre}`);
        console.error(error.message);
    }
}

// 1. Nodo.
probar("Nodo: creación y enlace", () => {
    const primero = new Nodo("A");
    const segundo = new Nodo("B");

    primero.siguiente = segundo;

    assert.equal(primero.dato, "A");
    assert.equal(primero.siguiente.dato, "B");
});

// 2. Lista enlazada.
probar("Lista: agregar y consultar", () => {
    const lista = new ListaEnlazada();

    lista.agregarAlFinal(10);
    lista.agregarAlFinal(20);

    assert.equal(lista.obtenerTamanio(), 2);
    assert.deepEqual(lista.aArreglo(), [10, 20]);
});

probar("Lista: caso vacío", () => {
    const lista = new ListaEnlazada();

    assert.equal(lista.estaVacia(), true);
    assert.equal(lista.tamanioRecursivo(), 0);
    assert.equal(lista.buscarRecursivo(dato => dato === 10), null);
});

// 3. Cola.
probar("Cola: FIFO", () => {
    const cola = new Cola();

    cola.encolar("Lola");
    cola.encolar("Toby");

    assert.equal(cola.desencolar(), "Lola");
    assert.equal(cola.desencolar(), "Toby");
});

probar("Cola: caso vacío", () => {
    const cola = new Cola();

    assert.equal(cola.desencolar(), null);
    assert.equal(cola.verFrente(), null);
    assert.equal(cola.estaVacia(), true);
});

// 4. Pila.
probar("Pila: LIFO", () => {
    const pila = new Pila();

    pila.apilar("A");
    pila.apilar("B");

    assert.equal(pila.desapilar(), "B");
    assert.equal(pila.desapilar(), "A");
});

probar("Pila: caso vacío", () => {
    const pila = new Pila();

    assert.equal(pila.desapilar(), null);
    assert.equal(pila.verTope(), null);
});

// 5. Registro clínico.
probar("Registro clínico: guardar atención", () => {
    const registro = new RegistroClinico();

    registro.registrarAtencion("Lola", {
        motivo: "Vacunación",
        costo: 45000
    });

    const historial = registro.obtenerHistorial("Lola");

    assert.equal(historial.obteneramanio(), 1);
});

probar("Registro clínico: mascota inexistente", () => {
    const registro = new RegistroClinico();

    assert.equal(registro.obtenerHistorial("Desconocida"), null);
});

// 6. Recepción.
probar("Recepción: prioridad de urgencias", () => {
    const recepcion = new Recepcion();

    recepcion.registrarLlegada({
        mascota: "Toby",
        tipo: "General"
    });

    recepcion.registrarLlegada({
        mascota: "Luna",
        tipo: "Urgencia"
    });

    assert.equal(
        recepcion.llamarSiguiente().mascota,
        "Luna"
    );

    assert.equal(
        recepcion.llamarSiguiente().mascota,
        "Toby"
    );
});

probar("Recepción: sala vacía", () => {
    const recepcion = new Recepcion();

    assert.equal(recepcion.llamarSiguiente(), null);
});

// 7. Editor.
probar("Editor: deshacer y rehacer", () => {
    const editor = new Editor();

    editor.agregar("Lola", {
        motivo: "Consulta",
        costo: 60000
    });

    editor.deshacer();

    assert.equal(editor.registro.obtenerHistorial("Lola"), null);

    editor.rehacer();

    assert.equal(
        editor.registro.obtenerHistorial("Lola").tamanio(),
        1
    );
});

probar("Editor: rehacer sin acciones", () => {
    const editor = new Editor();

    assert.equal(editor.rehacer(), null);
});

// 8. Catálogo.
probar("Catálogo: contar servicios", () => {
    assert.equal(contarServicios(catalogo), 9);
});

probar("Catálogo: profundidad", () => {
    assert.equal(profundidad(catalogo), 3);
});

probar("Catálogo: buscar servicio", () => {
    assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
    assert.equal(buscarServicio(catalogo, "Inexistente"), null);
});

probar("Catálogo: ruta", () => {
    assert.deepEqual(
        rutaDeServicio(catalogo, "Gata"),
        ["Patitas", "Cirugías", "Esterilización", "Gata"]
    );
});

probar("Catálogo: precio del paquete", () => {
    const cirugias = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Cirugías"
    );

    assert.equal(precioPaquete(cirugias), 702000);
});

probar("Catálogo: servicios en rango", () => {
    assert.equal(
        serviciosEnRango(catalogo, 80000, 150000).length,
        5
    );
});
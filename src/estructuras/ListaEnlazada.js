const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }

        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            nuevo.siguiente = this.cabeza;
            this.cabeza = nuevo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer(dato => datos.push(dato));
        return datos;
    }

    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
        }

        if (actual === null) {
            return false;
        }

        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;

        if (actual === this.cola) {
            this.cola = nuevo;
        }

        this.tamanio++;
        return true;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }

        if (actual === null) {
            return null;
        }

        if (anterior === null) {
            this.cabeza = actual.siguiente;
        } else {
            anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) {
            this.cola = anterior;
        }

        this.tamanio--;

        if (this.tamanio === 0) {
            this.cabeza = null;
            this.cola = null;
        }

        actual.siguiente = null;
        return actual.dato;
    }

    // Cuenta los nodos recursivamente.
    tamanioRecursivo() {
        const contar = nodo => {
            if (nodo === null) {
                return 0;
            }

            return 1 + contar(nodo.siguiente);
        };

        return contar(this.cabeza);
    }

    // Suma los costos de las atenciones recursivamente.
    costoTotalRecursivo() {
        const sumar = nodo => {
            if (nodo === null) {
                return 0;
            }

            const costo = Number(
                nodo.dato.costo ?? nodo.dato.precio ?? 0
            );

            return costo + sumar(nodo.siguiente);
        };

        return sumar(this.cabeza);
    }

    // Busca un dato mediante una condición.
    buscarRecursivo(condicion) {
        const buscar = nodo => {
            if (nodo === null) {
                return null;
            }

            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            return buscar(nodo.siguiente);
        };

        return buscar(this.cabeza);
    }

    // Imprime los datos desde el último hasta el primero.
    imprimirAlReves() {
        const imprimir = nodo => {
            if (nodo === null) {
                return;
            }

            imprimir(nodo.siguiente);
            console.log(nodo.dato);
        };

        imprimir(this.cabeza);
    }
}

module.exports = ListaEnlazada;

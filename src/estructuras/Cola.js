const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }

        this.cantidad++;
    }

    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const eliminado = this.frente;

        this.frente = this.frente.siguiente;
        this.cantidad--;

        if (this.cantidad === 0) {
            this.frente = null;
            this.final = null;
        }

        eliminado.siguiente = null;

        return eliminado.dato;
    }

    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
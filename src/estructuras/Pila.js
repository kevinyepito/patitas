class Pila {
    constructor() {
        this.elementos = [];
    }

    apilar(dato) {
        this.elementos.push(dato);
    }

    desapilar() {
        return this.estaVacia()
            ? null
            : this.elementos.pop();
    }

    verTope() {
        return this.estaVacia()
            ? null
            : this.elementos[this.elementos.length - 1];
    }

    estaVacia() {
        return this.elementos.length === 0;
    }

    tamanio() {
        return this.elementos.length;
    }
}

module.exports = Pila;
const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        // Cada nombre de mascota apunta a su propia lista enlazada.
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }

        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    recorrerHistoriales(callback) {
        for (const [mascota, historial] of this.historiales) {
            callback(mascota, historial);
        }
    }
}

module.exports = RegistroClinico;

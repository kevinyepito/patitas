const RegistroClinico = require("./RegistroClinico");
const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        // Una acción nueva elimina la posibilidad de rehacer.
        this.pilaRehacer = new Pila();

        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota,
            atencion
        });

        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (!historial) {
            return null;
        }

        let anterior = null;
        let actual = historial.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }

        if (actual === null) {
            return null;
        }

        const atencion = actual.dato;
        const datoAnterior = anterior ? anterior.dato : null;

        const eliminado = historial.eliminar(
            dato => dato === atencion
        );

        this.pilaRehacer = new Pila();

        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota,
            atencion: eliminado,
            datoAnterior
        });

        return eliminado;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === "agregar") {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (historial) {
                historial.eliminar(
                    dato => dato === accion.atencion
                );
            }
        }

        if (accion.tipo === "eliminar") {
            let historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (!historial) {
                this.registro.registrarAtencion(
                    accion.mascota,
                    accion.atencion
                );
            } else if (accion.datoAnterior === null) {
                historial.agregarAlInicio(accion.atencion);
            } else {
                const insertado = historial.insertarDespuesDe(
                    dato => dato === accion.datoAnterior,
                    accion.atencion
                );

                if (!insertado) {
                    historial.agregarAlFinal(accion.atencion);
                }
            }
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === "agregar") {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        }

        if (accion.tipo === "eliminar") {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (historial) {
                historial.eliminar(
                    dato => dato === accion.atencion
                );
            }
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }
}

module.exports = Editor;
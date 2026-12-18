const Pila = require("../estructuras/Pila");

class EditorClinico {
    constructor(registro = { registros: new Map() }) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    _registrarNuevaAccion(accion) {
        this.pilaDeshacer.apilar(accion);
        this.pilaRehacer.limpiar();
    }

    agregar(mascota, atencion) {
        const registro = {
            mascota,
            atencion,
            marcaTiempo: Date.now(),
        };

        this._aplicarAgregado(registro);

        const accion = {
            tipo: "AGREGAR",
            descripcion: `Agregar atención de ${mascota}`,
            mascota,
            registro,
            deshacer: () => {
                this._aplicarEliminacion(mascota, (elemento) => elemento === registro);
            },
            rehacer: () => {
                this._aplicarAgregado(registro);
            },
        };

        this._registrarNuevaAccion(accion);
        return registro;
    }

    eliminar(mascota, condicion) {
        const eliminado = this._aplicarEliminacion(mascota, condicion);
        if (!eliminado) {
            return null;
        }

        const accion = {
            tipo: "ELIMINAR",
            descripcion: `Eliminar atención de ${mascota}`,
            mascota,
            registro: eliminado,
            deshacer: () => {
                this._aplicarAgregado(eliminado);
            },
            rehacer: () => {
                this._aplicarEliminacion(mascota, (elemento) => elemento === eliminado);
            },
        };

        this._registrarNuevaAccion(accion);
        return eliminado;
    }

    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();
        accion.deshacer();
        this.pilaRehacer.apilar(accion);

        return accion;
    }

    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();
        accion.rehacer();
        this.pilaDeshacer.apilar(accion);

        return accion;
    }

    _aplicarAgregado(registro) {
        if (typeof this.registro.agregarAtencion === "function") {
            return this.registro.agregarAtencion(registro.mascota, registro);
        }
        if (typeof this.registro.registrarAtencion === "function") {
            return this.registro.registrarAtencion(registro.mascota, registro);
        }
        if (!this.registro.registros) {
            this.registro.registros = new Map();
        }
        if (!this.registro.registros.has(registro.mascota)) {
            this.registro.registros.set(registro.mascota, []);
        }
        this.registro.registros.get(registro.mascota).push(registro);
        return registro;
    }

    _aplicarEliminacion(mascota, condicion) {
        const comparador =
            typeof condicion === "function"
                ? condicion
                : (elemento) =>
                      elemento &&
                      typeof elemento === "object" &&
                      Object.entries(condicion || {}).every(
                          ([clave, valor]) =>
                              elemento[clave] === valor ||
                              (elemento.atencion && elemento.atencion[clave] === valor)
                      );

        if (typeof this.registro.eliminarAtencion === "function") {
            return this.registro.eliminarAtencion(mascota, comparador);
        }

        const lista = this.registro.registros && this.registro.registros.get(mascota);
        if (!Array.isArray(lista) || lista.length === 0) {
            return null;
        }

        const indice = lista.findIndex(comparador);
        if (indice === -1) {
            return null;
        }

        const [eliminado] = lista.splice(indice, 1);
        return eliminado;
    }
}

module.exports = EditorClinico;
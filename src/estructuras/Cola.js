const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    reiniciarColaVacia() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (!this.final) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad += 1;
    }

    desencolar() {
        if (!this.frente || this.cantidad === 0) {
            this.reiniciarColaVacia();
            return null;
        }

        const datoDesencolado = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad -= 1;

        if (!this.frente || this.cantidad === 0) {
            this.reiniciarColaVacia();
        }

        return datoDesencolado;
    }

    verFrente() {
        return this.frente ? this.frente.dato : null;
    }

    estaVacia() {
        return this.cantidad === 0 && this.frente === null && this.final === null;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
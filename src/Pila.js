class Stack {
    constructor() {
        this.items = [];
    }

    apilar(dato) {
        this.items.push(dato);
        return this.items.length;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }
        return this.items.pop();
    }

    limpiar() {
        this.items.length = 0;
    }

    verTope() {
        if (this.estaVacia()) {
            return null;
        }
        return this.items[this.items.length - 1];
    }

    estaVacia() {
        return this.items.length === 0;
    }

    tamanio() {
        return this.items.length;
    }
}

module.exports = Stack;
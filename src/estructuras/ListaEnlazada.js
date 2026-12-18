const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.colaFinal = null;
        this.longitud = 0;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = this.cabeza;
        this.cabeza = nuevoNodo;

        if (!this.colaFinal) {
            this.colaFinal = nuevoNodo;
        }

        this.longitud += 1;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (!this.cabeza) {
            this.cabeza = nuevoNodo;
            this.colaFinal = nuevoNodo;
        } else {
            this.colaFinal.siguiente = nuevoNodo;
            this.colaFinal = nuevoNodo;
        }

        this.longitud += 1;
    }

    eliminarPrimero() {
        if (!this.cabeza) {
            return null;
        }

        const datoEliminado = this.cabeza.dato;
        this.cabeza = this.cabeza.siguiente;
        this.longitud -= 1;

        if (!this.cabeza) {
            this.colaFinal = null;
        }

        return datoEliminado;
    }

    eliminarUltimo() {
        if (!this.cabeza) {
            return null;
        }

        if (this.cabeza === this.colaFinal) {
            const datoEliminado = this.cabeza.dato;
            this.cabeza = null;
            this.colaFinal = null;
            this.longitud = 0;
            return datoEliminado;
        }

        let obtenido = this.cabeza;
        while (obtenido.siguiente !== this.colaFinal) {
            obtenido = obtenido.siguiente;
        }

        const datoEliminado = this.colaFinal.dato;
        obtenido.siguiente = null;
        this.colaFinal = obtenido;
        this.longitud -= 1;

        return datoEliminado;
    }

    recorrer(funcion) {
        let obtenido = this.cabeza;
        let indice = 0;
        while (obtenido !== null) {
            funcion(obtenido.dato, indice);
            obtenido = obtenido.siguiente;
            indice++;
        }
    }

    costoTotal() {
        let total = 0;
        this.recorrer((registro) => {
            total += Number(registro?.costo ?? registro?.precio ?? 0);
        });
        return total;
    }

    aArreglo() {
        const arreglo = [];
        this.recorrer((dato) => {
            arreglo.push(dato);
        });
        return arreglo;
    }

    estaVacia() {
        return this.longitud === 0;
    }

    obtenerTamanio() {
        return this.longitud;
    }

    buscar(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("El criterio debe ser una función.");
        }

        let obtenido = this.cabeza;

        while (obtenido !== null) {
            if (condicion(obtenido.dato)) {
                return obtenido.dato;
            }
            obtenido = obtenido.siguiente;
        }

        return null;
    }

    insertarDespues(condicion, dato) {
        if (typeof condicion !== "function") {
            throw new TypeError("El criterio debe ser una función.");
        }

        let obtenido = this.cabeza;

        while (obtenido !== null) {
            if (condicion(obtenido.dato)) {
                const nuevoNodo = new Nodo(dato);
                nuevoNodo.siguiente = obtenido.siguiente;
                obtenido.siguiente = nuevoNodo;

                if (obtenido === this.colaFinal) {
                    this.colaFinal = nuevoNodo;
                }

                this.longitud += 1;
                return true;
            }
            obtenido = obtenido.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("El criterio debe ser una función.");
        }

        let obtenido = this.cabeza;
        let anterior = null;

        while (obtenido !== null) {
            if (condicion(obtenido.dato)) {
                const datoEliminado = obtenido.dato;

                if (obtenido === this.cabeza) {
                    this.cabeza = obtenido.siguiente;
                    if (!this.cabeza) {
                        this.colaFinal = null;
                    }
                } else {
                    anterior.siguiente = obtenido.siguiente;
                    if (obtenido === this.colaFinal) {
                        this.colaFinal = anterior;
                    }
                }

                this.longitud -= 1;
                return datoEliminado;
            }

            anterior = obtenido;
            obtenido = obtenido.siguiente;
        }

        return null;
    }

    tamanioRecursivo() {
        const contarDesde = (nodoActual) => {
            if (nodoActual === null) {
                return 0;
            }
            return 1 + contarDesde(nodoActual.siguiente);
        };

        return contarDesde(this.cabeza);
    }

    costoTotalRecursivo() {
        const sumarDesde = (nodoActual) => {
            if (nodoActual === null) {
                return 0;
            }
            const registro = nodoActual.dato;
            const costoActual = Number(registro?.costo ?? registro?.precio ?? 0);
            return costoActual + sumarDesde(nodoActual.siguiente);
        };

        return sumarDesde(this.cabeza);
    }

    buscarRecursivo(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("El criterio debe ser una función.");
        }

        const buscarDesde = (nodoActual) => {
            if (nodoActual === null) {
                return null;
            }
            if (condicion(nodoActual.dato)) {
                return nodoActual.dato;
            }
            return buscarDesde(nodoActual.siguiente);
        };

        return buscarDesde(this.cabeza);
    }

    imprimirAlReves() {
        const valores = [];
        this.recorrer((dato) => valores.push(dato));

        for (let indice = valores.length - 1; indice >= 0; indice -= 1) {
            console.log(valores[indice]);
        }
    }

    imprimirAlRevesRecursivo() {
        const imprimirDesde = (nodoActual) => {
            if (nodoActual === null) {
                return;
            }
            imprimirDesde(nodoActual.siguiente);
            console.log(nodoActual.dato);
        };

        imprimirDesde(this.cabeza);
    }
}

module.exports = ListaEnlazada;
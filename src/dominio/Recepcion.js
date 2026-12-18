const Cola = require("../estructuras/Cola");

const TIPOS_VALIDOS = new Set(["urgente", "general"]);

class Recepcion {
    constructor() {
        this.colaUrgencias = new Cola();
        this.colaGeneral = new Cola();
    }

    normalizarTipo(tipo) {
        if (typeof tipo !== "string") {
            throw new TypeError("El tipo de turno debe ser una cadena ('urgente' o 'general').");
        }

        const normalizado = tipo.trim().toLowerCase();
        if (!TIPOS_VALIDOS.has(normalizado)) {
            throw new Error(`Tipo de turno no válido: '${tipo}'. Se esperaba 'urgente' o 'general'.`);
        }

        return normalizado;
    }

    registrarLlegada(turno) {
        if (!turno || typeof turno !== "object") {
            throw new TypeError("El turno debe ser un objeto válido.");
        }

        const tipoNormalizado = this.normalizarTipo(turno.tipo);
        const entrada = {
            ...turno,
            tipo: tipoNormalizado,
        };

        if (tipoNormalizado === "urgente") {
            this.colaUrgencias.encolar(entrada);
        } else {
            this.colaGeneral.encolar(entrada);
        }

        return entrada;
    }

    verSiguiente() {
        if (!this.colaUrgencias.estaVacia()) {
            return this.colaUrgencias.verFrente();
        }

        if (!this.colaGeneral.estaVacia()) {
            return this.colaGeneral.verFrente();
        }

        return null;
    }

    tamanio() {
        return this.colaUrgencias.tamanio() + this.colaGeneral.tamanio();
    }

    estaVacia() {
        return this.colaUrgencias.estaVacia() && this.colaGeneral.estaVacia();
    }

    llamarSiguiente() {
        if (this.estaVacia()) {
            console.log("[Aviso] No hay mascotas en espera ni turnos disponibles para llamar al siguiente.");
            return null;
        }

        if (!this.colaUrgencias.estaVacia()) {
            return this.colaUrgencias.desencolar();
        }

        return this.colaGeneral.desencolar();
    }
}

module.exports = Recepcion;
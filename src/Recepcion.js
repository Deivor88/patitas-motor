const Queue = require("./Cola");

const VALID_TYPES = new Set(["urgent", "general"]);

class Reception {
    constructor() {
        this.urgentQueue = new Queue();
        this.generalQueue = new Queue();
    }

    normalizeType(type) {
        if (typeof type !== "string") {
            throw new TypeError("Turn type must be a string ('urgent' or 'general')");
        }

        const normalized = type.trim().toLowerCase();
        if (!VALID_TYPES.has(normalized)) {
            throw new Error(`Invalid turn type '${type}'. Expected 'urgent' or 'general'`);
        }

        return normalized;
    }

    registrarLlegada(turn) {
        if (!turn || typeof turn !== "object") {
            throw new TypeError("Turn must be a valid object");
        }

        const normalizedType = this.normalizeType(turn.type);
        const entry = {
            ...turn,
            type: normalizedType,
        };

        if (normalizedType === "urgent") {
            this.urgentQueue.encolar(entry);
        } else {
            this.generalQueue.encolar(entry);
        }

        return entry;
    }

    llamarSiguiente() {
        if (!this.urgentQueue.estaVacia()) {
            return this.urgentQueue.desencolar();
        }

        if (!this.generalQueue.estaVacia()) {
            return this.generalQueue.desencolar();
        }

        return null;
    }

    verSiguiente() {
        if (!this.urgentQueue.estaVacia()) {
            return this.urgentQueue.verFrente();
        }

        if (!this.generalQueue.estaVacia()) {
            return this.generalQueue.verFrente();
        }

        return null;
    }

    tamanio() {
        return this.urgentQueue.tamanio() + this.generalQueue.tamanio();
    }

    estaVacia() {
        return this.urgentQueue.estaVacia() && this.generalQueue.estaVacia();
    }

    llamarSiguiente() {
    if (this.estaVacia()) {
        console.log("[Aviso] No hay mascotas en espera ni turnos disponibles para llamar al siguiente.");
        return null;
    }

    if (!this.urgentQueue.estaVacia()) {
        return this.urgentQueue.desencolar();
    }

    return this.generalQueue.desencolar();
}
}

module.exports = Reception;
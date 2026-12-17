const Stack = require("./Pila");

class ClinicalEditor {
    constructor(registry = { records: new Map() }) {
        this.registry = registry;
        this.undoStack = new Stack();
        this.redoStack = new Stack();
    }

    _recordNewAction(action) {
        this.undoStack.apilar(action);
        this.redoStack.limpiar();
    }

    agregar(pet, attention) {
        const record = {
            pet,
            attention,
            timestamp: Date.now(),
        };

        this._applyAdd(record);

        const action = {
            type: "ADD",
            description: `Add attention for ${pet}`,
            pet,
            record,
            undo: () => {
                this._applyRemove(pet, (item) => item === record);
            },
            redo: () => {
                this._applyAdd(record);
            },
        };

        this._recordNewAction(action);
        return record;
    }

    eliminar(pet, condition) {
        const removed = this._applyRemove(pet, condition);
        if (!removed) {
            return null;
        }

        const action = {
            type: "REMOVE",
            description: `Remove attention for ${pet}`,
            pet,
            record: removed,
            undo: () => {
                this._applyAdd(removed);
            },
            redo: () => {
                this._applyRemove(pet, (item) => item === removed);
            },
        };

        this._recordNewAction(action);
        return removed;
    }

    deshacer() {
        if (this.undoStack.estaVacia()) {
            return null;
        }

        const action = this.undoStack.desapilar();
        action.undo();
        this.redoStack.apilar(action);

        return action;
    }

    rehacer() {
        if (this.redoStack.estaVacia()) {
            return null;
        }

        const action = this.redoStack.desapilar();
        action.redo();
        this.undoStack.apilar(action);

        return action;
    }

    _applyAdd(record) {
        if (typeof this.registry.agregarAtencion === "function") {
            return this.registry.agregarAtencion(record.pet, record);
        }
        if (typeof this.registry.registrarAtencion === "function") {
            return this.registry.registrarAtencion(record.pet, record);
        }
        if (!this.registry.records) {
            this.registry.records = new Map();
        }
        if (!this.registry.records.has(record.pet)) {
            this.registry.records.set(record.pet, []);
        }
        this.registry.records.get(record.pet).push(record);
        return record;
    }

    _applyRemove(pet, condition) {
        const matcher =
            typeof condition === "function"
                ? condition
                : (item) =>
                      item &&
                      typeof item === "object" &&
                      Object.entries(condition || {}).every(
                          ([key, value]) =>
                              item[key] === value ||
                              (item.attention && item.attention[key] === value)
                      );

        if (typeof this.registry.eliminarAtencion === "function") {
            return this.registry.eliminarAtencion(pet, matcher);
        }

        const list = this.registry.records && this.registry.records.get(pet);
        if (!Array.isArray(list) || list.length === 0) {
            return null;
        }

        const index = list.findIndex(matcher);
        if (index === -1) {
            return null;
        }

        const [removed] = list.splice(index, 1);
        return removed;
    }
}

module.exports = ClinicalEditor;
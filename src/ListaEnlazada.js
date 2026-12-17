const node = require("./Nodo");

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    addBeginning(data) {
        const newNode = new node(data);
        newNode.next = this.head;
        this.head = newNode;

        if (!this.tail) {
            this.tail = newNode;
        }

        this.length += 1;
    }

    addEnd(data) {
        const newNode = new node(data);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.length += 1;
    }

    removeFirst() {
        if (!this.head) {
            return null;
        }

        const removedData = this.head.data;
        this.head = this.head.next;
        this.length -= 1;

        if (!this.head) {
            this.tail = null;
        }

        return removedData;
    }

    removeLast() {
        if (!this.head) {
            return null;
        }

        if (this.head === this.tail) {
            const removedData = this.head.data;
            this.head = null;
            this.tail = null;
            this.length = 0;
            return removedData;
        }

        let current = this.head;
        while (current.next !== this.tail) {
            current = current.next;
        }

        const removedData = this.tail.data;
        current.next = null;
        this.tail = current;
        this.length -= 1;

        return removedData;
    }

    iterate(Callback) {
        let current = this.head;
        let index = 0;
        while (current !== null) {
            Callback(current.data, index);
            current = current.next;
            index++;
        }
    }

    toArray() {
        const array = [];
        this.iterate((data) => {
            array.push(data);
        });
        return array;
    }

    empty() {
        return this.length === 0;
    }

    returnLength() {
        return this.length;
    }

    find(predicate) {
        if (typeof predicate !== "function") {
            throw new TypeError("Predicate must be a function");
        }

        let current = this.head;

        while (current !== null) {
            if (predicate(current.data)) {
                return current.data;
            }
            current = current.next;
        }

        return null;
    }

    insertAfter(predicate, data) {
        if (typeof predicate !== "function") {
            throw new TypeError("Predicate must be a function");
        }

        let current = this.head;

        while (current !== null) {
            if (predicate(current.data)) {
                const newNode = new node(data);
                newNode.next = current.next;
                current.next = newNode;

                if (current === this.tail) {
                    this.tail = newNode;
                }

                this.length += 1;
                return true;
            }
            current = current.next;
        }

        return false;
    }

    remove(predicate) {
        if (typeof predicate !== "function") {
            throw new TypeError("Predicate must be a function");
        }

        let current = this.head;
        let previous = null;

        while (current !== null) {
            if (predicate(current.data)) {
                const removedData = current.data;

                if (current === this.head) {
                    this.head = current.next;
                    if (!this.head) {
                        this.tail = null;
                    }
                } else {
                    previous.next = current.next;
                    if (current === this.tail) {
                        this.tail = previous;
                    }
                }

                this.length -= 1;
                return removedData;
            }

            previous = current;
            current = current.next;
        }

        return null;
    }

    tamanioRecursivo() {
        const contarDesde = (currentNode) => {
            if (currentNode === null) {
                return 0;
            }
            return 1 + contarDesde(currentNode.next);
        };

        return contarDesde(this.head);
    }

    costoTotalRecursivo() {
        const sumarDesde = (currentNode) => {
            if (currentNode === null) {
                return 0;
            }
            const registro = currentNode.data;
            const costoActual = Number(registro?.costo ?? registro?.precio ?? 0);
            return costoActual + sumarDesde(currentNode.next);
        };

        return sumarDesde(this.head);
    }

    buscarRecursivo(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("Condition must be a function");
        }

        const buscarDesde = (currentNode) => {
            if (currentNode === null) {
                return null;
            }
            if (condicion(currentNode.data)) {
                return currentNode.data;
            }
            return buscarDesde(currentNode.next);
        };

        return buscarDesde(this.head);
    }

    imprimirAlReves() {
        const imprimirDesde = (currentNode) => {
            if (currentNode === null) {
                return;
            }
            imprimirDesde(currentNode.next);
            console.log(currentNode.data);
        };

        imprimirDesde(this.head);
    }
}

module.exports = LinkedList;
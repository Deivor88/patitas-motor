const Node = require("./Nodo");

class Queue {
    constructor() {
        this.front = null;
        this.rear = null;
        this.count = 0;
    }

    resetEmptyQueue() {
        this.front = null;
        this.rear = null;
        this.count = 0;
    }

    encolar(data) {
        const newNode = new Node(data);

        if (!this.rear) {
            this.front = newNode;
            this.rear = newNode;
        } else {
            this.rear.next = newNode;
            this.rear = newNode;
        }

        this.count += 1;
    }

    desencolar() {
        if (!this.front || this.count === 0) {
            this.resetEmptyQueue();
            return null;
        }

        const dequeuedData = this.front.data;
        this.front = this.front.next;
        this.count -= 1;

        if (!this.front || this.count === 0) {
            this.resetEmptyQueue();
        }

        return dequeuedData;
    }

    verFrente() {
        return this.front ? this.front.data : null;
    }

    estaVacia() {
        return this.count === 0 && this.front === null && this.rear === null;
    }

    tamanio() {
        return this.count;
    }
}

module.exports = Queue;
const Queue = require("../src/Cola");

function assert(condition, message) {
    if (!condition) {
        throw new Error(`Assertion failed: ${message}`);
    }
}

function verifyEmptyState(queue, stepLabel) {
    assert(queue.estaVacia() === true, `[${stepLabel}] Queue should be empty`);
    assert(queue.tamanio() === 0, `[${stepLabel}] Queue size should be 0`);
    assert(queue.verFrente() === null, `[${stepLabel}] Front item should be null`);
    assert(queue.front === null, `[${stepLabel}] Internal front pointer should be null`);
    assert(queue.rear === null, `[${stepLabel}] Internal rear pointer should be null`);
}

function runQueueTests() {
    const receptionQueue = new Queue();

    // 1. Initial empty state and dequeue on empty queue
    verifyEmptyState(receptionQueue, "Initial empty queue");
    assert(receptionQueue.desencolar() === null, "Dequeueing an empty queue should return null");
    verifyEmptyState(receptionQueue, "After dequeue on empty queue");

    // 2. Enqueue 5 reception turns (pet, guardian, arrivalTime, reason)
    const turns = [
        {
            pet: "Lola",
            guardian: "Ana Martínez",
            arrivalTime: "08:05",
            reason: "Annual vaccination",
        },
        {
            pet: "Toby",
            guardian: "Carlos Gómez",
            arrivalTime: "08:12",
            reason: "Limping consultation",
        },
        {
            pet: "Mía",
            guardian: "Sofía Restrepo",
            arrivalTime: "08:19",
            reason: "Post-surgical checkup",
        },
        {
            pet: "Max",
            guardian: "Diego Pérez",
            arrivalTime: "08:27",
            reason: "Ear infection check",
        },
        {
            pet: "Luna",
            guardian: "Valentina Ruiz",
            arrivalTime: "08:34",
            reason: "Deworming",
        },
    ];

    turns.forEach((turn, index) => {
        receptionQueue.encolar(turn);
        assert(receptionQueue.tamanio() === index + 1, `Expected size ${index + 1} after enqueue`);
        assert(receptionQueue.estaVacia() === false, "Queue should not be empty after enqueue");
        assert(
            receptionQueue.verFrente().pet === turns[0].pet,
            `Front should remain ${turns[0].pet} while adding later turns`
        );
    });

    console.log("5 turns enqueued. Current size:", receptionQueue.tamanio());
    console.log("Next turn (peek):", receptionQueue.verFrente());

    // 3. Dequeue turns one by one and verify FIFO order
    for (let i = 0; i < turns.length; i++) {
        const expectedTurn = turns[i];
        const nextUp = receptionQueue.verFrente();
        assert(nextUp && nextUp.pet === expectedTurn.pet, `Expected front ${expectedTurn.pet}`);

        const calledTurn = receptionQueue.desencolar();
        console.log(
            `Called #${i + 1}: ${calledTurn.pet} (${calledTurn.arrivalTime}) — ${calledTurn.reason} [Guardian: ${calledTurn.guardian}]`
        );

        assert(calledTurn.pet === expectedTurn.pet, `Expected dequeued pet ${expectedTurn.pet}`);
        assert(calledTurn.guardian === expectedTurn.guardian, "Guardian mismatch");
        assert(calledTurn.arrivalTime === expectedTurn.arrivalTime, "Arrival time mismatch");
        assert(calledTurn.reason === expectedTurn.reason, "Reason mismatch");
        assert(
            receptionQueue.tamanio() === turns.length - (i + 1),
            `Expected remaining size ${turns.length - (i + 1)}`
        );
    }

    // 4. Verify queue is completely empty and pointers are null
    verifyEmptyState(receptionQueue, "After dequeueing all 5 turns");
    assert(receptionQueue.desencolar() === null, "Extra dequeue after emptying should return null");
    verifyEmptyState(receptionQueue, "After extra dequeue on emptied queue");

    console.log("All 5 reception turns and edge cases passed successfully!");
}

runQueueTests();
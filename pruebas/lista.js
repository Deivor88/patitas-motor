const LinkedList = require("../src/ListaEnlazada");

function assert(condition, message) {
    if (!condition) {
        throw new Error(message || "Assertion failed");
    }
}

function verify(list, expected, step) {
    const headValue = list.head ? list.head.data : null;
    const tailValue = list.tail ? list.tail.data : null;
    const lengthValue = list.length;

    assert(headValue === expected.head, `Step ${step}: Expected head value ${expected.head}, got ${headValue}`);
    assert(tailValue === expected.tail, `Step ${step}: Expected tail value ${expected.tail}, got ${tailValue}`);
    assert(lengthValue === expected.length, `Step ${step}: Expected length ${expected.length}, got ${lengthValue}`);

    if (lengthValue === 0) {
        assert(list.head === null && list.tail === null, `Step ${step}: Expected both head and tail to be null for an empty list`);
    } else if (lengthValue === 1) {
        assert(list.head === list.tail, `[${step}] with 1 node, head and tail must be the same node`);
        assert(list.head.next === null, `[${step}] with 1 node, head next must be null`);
    } else if (lengthValue === 2) {
        assert(list.head.next === list.tail, `[${step}] with 2 nodes, head next must be the tail`);
        assert(list.tail.next === null, `[${step}] with 2 nodes, tail next must be null`);
    }

    console.log(`OK | ${step} -> head: ${headValue}, tail: ${tailValue}, length: ${lengthValue}`);
}

function verifyState(list, expected, step) {
    const headData = list.head ? list.head.data : null;
    const tailData = list.tail ? list.tail.data : null;

    assert(headData === expected.head, `[${step}] expected head ${expected.head}, got ${headData}`);
    assert(tailData === expected.tail, `[${step}] expected tail ${expected.tail}, got ${tailData}`);
    assert(list.length === expected.length, `[${step}] expected length ${expected.length}, got ${list.length}`);

    let count = 0;
    let current = list.head;
    let lastVisited = null;

    while (current !== null) {
        count += 1;
        lastVisited = current;
        current = current.next;
    }

    assert(count === list.length, `[${step}] counted ${count} nodes, but length is ${list.length}`);

    if (list.length === 0) {
        assert(list.head === null && list.tail === null, `[${step}] empty list must have null head and tail`);
    } else if (list.length === 1) {
        assert(list.head === list.tail, `[${step}] single-node list must have head === tail`);
        assert(list.head.next === null, `[${step}] single node must have next === null`);
    } else {
        assert(list.head !== list.tail, `[${step}] multi-node list must have distinct head and tail`);
        assert(lastVisited === list.tail, `[${step}] traversal must end at tail`);
        assert(list.tail.next === null, `[${step}] tail must have next === null`);
    }

    console.log(`OK | ${step} -> head: ${headData}, tail: ${tailData}, length: ${list.length}`);
}

function runTest() {
    const list = new LinkedList();

    verify(list, { head: null, tail: null, length: 0 }, "case 1: empty list");

    list.addEnd("N1");
    verify(list, { head: "N1", tail: "N1", length: 1 }, "case 2: list with 1 node");

    list.addEnd("N2");
    verify(list, { head: "N1", tail: "N2", length: 2 }, "case 3: list with 2 nodes");

    list.removeLast();
    verify(list, { head: "N1", tail: "N1", length: 1 }, "case 4: back to one node");

    list.removeFirst();
    verify(list, { head: null, tail: null, length: 0 }, "case 5: back to empty list");

    list.addBeginning("N3");
    verify(list, { head: "N3", tail: "N3", length: 1 }, "case 6: insert into empty list (1 node)");
}

function testFind() {
    const records = new LinkedList();

    assert(
        records.find((record) => record.motive === "vaccination") === null,
        "[find] empty list must return null"
    );

    records.addEnd({ date: "02/02", motive: "vaccination", cost: 85000 });
    records.addEnd({ date: "15/03", motive: "weight check", cost: 50000 });
    records.addEnd({ date: "20/05", motive: "vaccination", cost: 90000 });

    const firstVaccination = records.find((record) => record.motive === "vaccination");
    assert(
        firstVaccination !== null && firstVaccination.date === "02/02",
        "[find] expected first vaccination from 02/02"
    );

    const surgery = records.find((record) => record.motive === "surgery");
    assert(surgery === null, "[find] non-existent motive must return null");

    console.log("OK | find() tests passed");
}

function testInsertAfter() {
    const records = new LinkedList();

    const insertedEmpty = records.insertAfter((r) => r.date === "02/02", {
        date: "10/02",
        motive: "deworming",
        cost: 35000,
    });
    assert(insertedEmpty === false && records.length === 0, "[insertAfter] empty list should return false");

    records.addEnd({ date: "02/02", motive: "vaccination", cost: 85000 });
    records.addEnd({ date: "20/05", motive: "dental cleaning", cost: 150000 });

    const insertedMiddle = records.insertAfter((r) => r.date === "02/02", {
        date: "15/03",
        motive: "weight check",
        cost: 50000,
    });
    assert(insertedMiddle === true && records.length === 3, "[insertAfter] should insert after 02/02");
    assert(records.head.next.data.date === "15/03", "[insertAfter] second node should be 15/03");

    const insertedAtEnd = records.insertAfter((r) => r.date === "20/05", {
        date: "30/06",
        motive: "checkup",
        cost: 60000,
    });
    assert(insertedAtEnd === true && records.tail.data.date === "30/06", "[insertAfter] tail should update");
    assert(records.length === 4, "[insertAfter] length should be 4");

    console.log("OK | insertAfter() tests passed");
}

function testRemove() {
    const records = new LinkedList();

    assert(records.remove((r) => r.date === "02/02") === null, "[remove] empty list should return null");

    records.addEnd({ date: "02/02", motive: "vaccination", cost: 85000 });
    records.addEnd({ date: "15/03", motive: "weight check", cost: 50000 });
    records.addEnd({ date: "20/05", motive: "dental cleaning", cost: 150000 });

    const removedMiddle = records.remove((r) => r.date === "15/03");
    assert(
        removedMiddle && removedMiddle.date === "15/03" && records.length === 2,
        "[remove] should remove middle node"
    );
    assert(records.head.next === records.tail, "[remove] head.next should point to tail");

    const removedTail = records.remove((r) => r.date === "20/05");
    assert(
        removedTail && removedTail.date === "20/05" && records.tail === records.head && records.length === 1,
        "[remove] should update tail when removing last node"
    );

    const removedLast = records.remove((r) => r.date === "02/02");
    assert(
        removedLast && removedLast.date === "02/02" && records.head === null && records.tail === null && records.length === 0,
        "[remove] removing last node should reset head, tail, and length"
    );

    console.log("OK | remove() tests passed");
}

function testEdgeCases() {
    const list = new LinkedList();

    const removedFromEmpty = list.remove((record) => record.id === 1);
    assert(removedFromEmpty === null, "[remove empty] expected null");
    assert(list.head === null && list.tail === null && list.length === 0, "[remove empty] list must stay empty");

    list.addEnd({ id: 1, motive: "vaccination" });
    const removedSingle = list.remove((record) => record.id === 1);
    assert(removedSingle && removedSingle.id === 1, "[remove single] expected removed record id 1");
    assert(list.head === null && list.tail === null && list.length === 0, "[remove single] head, tail, and length must reset");

    list.addEnd({ id: 10, motive: "vaccination" });
    list.addEnd({ id: 20, motive: "weight check" });
    list.addEnd({ id: 30, motive: "dental cleaning" });

    const removedNonExistent = list.remove((record) => record.id === 999);
    assert(removedNonExistent === null, "[remove non-existent] expected null");
    assert(
        list.head.data.id === 10 &&
        list.head.next.data.id === 20 &&
        list.tail.data.id === 30 &&
        list.length === 3,
        "[remove non-existent] list must remain intact"
    );

    const removedHead = list.remove((record) => record.id === 10);
    assert(removedHead && removedHead.id === 10, "[remove head] expected removed record id 10");
    assert(list.head.data.id === 20 && list.tail.data.id === 30 && list.length === 2, "[remove head] head should update to 20");
    assert(list.head.next === list.tail && list.tail.next === null, "[remove head] links must stay intact");

    const removedTail = list.remove((record) => record.id === 30);
    assert(removedTail && removedTail.id === 30, "[remove tail] expected removed record id 30");
    assert(list.head.data.id === 20 && list.tail.data.id === 20 && list.length === 1, "[remove tail] tail should update to 20");
    assert(list.head === list.tail && list.tail.next === null, "[remove tail] single remaining node must be head and tail");

    const insertedAfterTail = list.insertAfter((record) => record.id === 20, {
        id: 40,
        motive: "deworming",
    });
    assert(insertedAfterTail === true, "[insertAfter tail] expected true");
    assert(list.head.data.id === 20 && list.tail.data.id === 40 && list.length === 2, "[insertAfter tail] tail should update to 40");
    assert(list.head.next === list.tail && list.tail.next === null, "[insertAfter tail] links must stay intact");

    console.log("OK | all edge case tests passed");
}

function testInvariantChecks() {
    const list = new LinkedList();

    verifyState(list, { head: null, tail: null, length: 0 }, "initial empty list");

    list.addEnd("A");
    verifyState(list, { head: "A", tail: "A", length: 1 }, "after addEnd('A')");

    list.addEnd("B");
    verifyState(list, { head: "A", tail: "B", length: 2 }, "after addEnd('B')");

    list.insertAfter((x) => x === "A", "M");
    verifyState(list, { head: "A", tail: "B", length: 3 }, "after insertAfter('A', 'M')");

    list.remove((x) => x === "B");
    verifyState(list, { head: "A", tail: "M", length: 2 }, "after remove('B') [tail]");

    list.remove((x) => x === "A");
    verifyState(list, { head: "M", tail: "M", length: 1 }, "after remove('A') [head]");

    list.remove((x) => x === "M");
    verifyState(list, { head: null, tail: null, length: 0 }, "after remove('M') [last node]");
}



runTest();
testFind();
testInsertAfter();
testRemove();
testEdgeCases();
testInvariantChecks();
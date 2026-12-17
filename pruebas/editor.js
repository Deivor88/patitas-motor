const assert = require("assert");
const ClinicalEditor = require("../src/Editor");

function snapshotRegistry(editor) {
    if (!editor.registry || !editor.registry.records) {
        return {};
    }
    const result = {};
    for (const [pet, list] of editor.registry.records.entries()) {
        result[pet] = list.map((item) => item.attention);
    }
    return result;
}

function logState(stepTitle, editor, returnValue) {
    const undoTop = editor.undoStack.verTope();
    const redoTop = editor.redoStack.verTope();

    console.log(`\n--- ${stepTitle} ---`);
    if (returnValue !== undefined) {
        console.log("Return:", returnValue && returnValue.description ? returnValue.description : returnValue);
    }
    console.log("Registry:", JSON.stringify(snapshotRegistry(editor)));
    console.log(
        `undoStack (${editor.undoStack.tamanio()}): top = ${undoTop ? undoTop.description : "null"}`
    );
    console.log(
        `redoStack (${editor.redoStack.tamanio()}): top = ${redoTop ? redoTop.description : "null"}`
    );
}

const editor = new ClinicalEditor();

// 1. Initial state
logState("1. Initial state", editor);
assert.strictEqual(editor.undoStack.estaVacia(), true);
assert.strictEqual(editor.redoStack.estaVacia(), true);
assert.strictEqual(editor.rehacer(), null);

// 2. Add attention for Toby
const att1 = editor.agregar("Toby", { id: "A1", reason: "Vaccine checkup" });
logState("2. Add attention for Toby (A1)", editor);
assert.strictEqual(editor.undoStack.tamanio(), 1);
assert.strictEqual(editor.redoStack.estaVacia(), true);

// 3. Add attention for Luna
const att2 = editor.agregar("Luna", { id: "A2", reason: "Deworming" });
logState("3. Add attention for Luna (A2)", editor);
assert.strictEqual(editor.undoStack.tamanio(), 2);
assert.strictEqual(editor.redoStack.estaVacia(), true);

// 4. Remove Luna's attention
const removed = editor.eliminar("Luna", (item) => item.attention && item.attention.id === "A2");
logState("4. Remove Luna's attention (A2)", editor);
assert.ok(removed);
assert.strictEqual(editor.undoStack.tamanio(), 3);
assert.strictEqual(editor.redoStack.estaVacia(), true);

// 5. Undo removal -> restores Luna's A2
const u1 = editor.deshacer();
logState("5. Undo #1 (restore Luna A2)", editor, u1);
assert.strictEqual(editor.undoStack.tamanio(), 2);
assert.strictEqual(editor.redoStack.tamanio(), 1);
assert.strictEqual(snapshotRegistry(editor).Luna.length, 1);

// 6. Undo add Luna A2 -> removes Luna's A2
const u2 = editor.deshacer();
logState("6. Undo #2 (remove Luna A2)", editor, u2);
assert.strictEqual(editor.undoStack.tamanio(), 1);
assert.strictEqual(editor.redoStack.tamanio(), 2);
assert.strictEqual(snapshotRegistry(editor).Luna.length, 0);

// 7. Redo #1 -> re-adds Luna's A2
const r1 = editor.rehacer();
logState("7. Redo #1 (re-add Luna A2)", editor, r1);
assert.strictEqual(editor.undoStack.tamanio(), 2);
assert.strictEqual(editor.redoStack.tamanio(), 1);
assert.strictEqual(snapshotRegistry(editor).Luna.length, 1);

// 8. New action after undo/redo -> clears redoStack
const att3 = editor.agregar("Toby", { id: "A3", reason: "Nail trim" });
logState("8. New action: Add Toby (A3) -> redoStack must clear", editor);
assert.strictEqual(editor.undoStack.tamanio(), 3);
assert.strictEqual(editor.redoStack.estaVacia(), true);

// 9. Redo when redoStack is empty -> does nothing and returns null
const beforeEmptyRedo = JSON.stringify(snapshotRegistry(editor));
const rEmpty1 = editor.rehacer();
logState("9. Redo on empty redoStack (#1)", editor, rEmpty1);
assert.strictEqual(rEmpty1, null);
assert.strictEqual(editor.redoStack.estaVacia(), true);
assert.strictEqual(JSON.stringify(snapshotRegistry(editor)), beforeEmptyRedo);

// 10. Undo all 3 actions, then redo all 3, then one extra redo (last redo does nothing)
editor.deshacer(); // undoes Toby A3
editor.deshacer(); // undoes Luna A2
editor.deshacer(); // undoes Toby A1
logState("10a. After undoing all 3 actions", editor);
assert.strictEqual(editor.undoStack.estaVacia(), true);
assert.strictEqual(editor.redoStack.tamanio(), 3);
assert.ok(Object.values(snapshotRegistry(editor)).every((records) => records.length === 0));

editor.rehacer(); // redoes Toby A1
editor.rehacer(); // redoes Luna A2
editor.rehacer(); // redoes Toby A3
logState("10b. After redoing all 3 actions", editor);
assert.strictEqual(editor.undoStack.tamanio(), 3);
assert.strictEqual(editor.redoStack.estaVacia(), true);

const stateBeforeLastRedo = JSON.stringify(snapshotRegistry(editor));
const undoCountBeforeLastRedo = editor.undoStack.tamanio();
const lastRedo = editor.rehacer();
logState("10c. Last redo (nothing left to redo)", editor, lastRedo);

assert.strictEqual(lastRedo, null);
assert.strictEqual(editor.redoStack.estaVacia(), true);
assert.strictEqual(editor.undoStack.tamanio(), undoCountBeforeLastRedo);
assert.strictEqual(JSON.stringify(snapshotRegistry(editor)), stateBeforeLastRedo);

console.log("\nAll assertions passed successfully.");
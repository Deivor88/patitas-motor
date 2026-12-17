const assert = require("assert");
const ClinicalEditor = require("../src/Editor");
const { simulateMorning, saturdayMorningTurns } = require("../src/simulacion");

function getPetRecords(editor, petName) {
    const records = editor.registry && editor.registry.records;
    if (!records) return [];

    if (records instanceof Map) {
        return records.get(petName) || [];
    }
    if (Array.isArray(records)) {
        return records.filter((item) => item && item.pet === petName);
    }
    if (typeof records === "object" && Array.isArray(records[petName])) {
        return records[petName];
    }
    return [];
}

// 1. Ejecutamos la jornada base de la mañana del sábado
const editor = new ClinicalEditor();
const schedule = simulateMorning({ turns: saturdayMorningTurns, editor });

const tobyCountBeforeMistake = getPetRecords(editor, "Toby").length;
const maxCountBeforeMistake = getPetRecords(editor, "Max").length;
const undoCountBeforeMistake = editor.undoStack.tamanio();

console.log("\n=== SIMULACIÓN DE ERROR Y CORRECCIÓN CON DESHACER ===");
console.log(
    `Antes del error -> Toby: ${tobyCountBeforeMistake} registro(s), Max: ${maxCountBeforeMistake} registro(s), undoStack: ${undoCountBeforeMistake}`
);

// 2. Error de la recepcionista: registra una atención de control post-vacuna en "Toby" por equivocación
const erroneousRecord = editor.agregar("Toby", {
    type: "general",
    reason: "Post-vaccine check",
    note: "Registered on Toby by mistake instead of Max",
});

console.log(
    `[Error registrado] Se agregó "${erroneousRecord.attention.reason}" en Toby. undoStack ahora tiene ${editor.undoStack.tamanio()} acción(es).`
);
assert.strictEqual(getPetRecords(editor, "Toby").length, tobyCountBeforeMistake + 1);

// 3. Detección del error: verificamos que el último registro en Toby fue un error de mascota
const tobyRecords = getPetRecords(editor, "Toby");
const lastTobyRecord = tobyRecords[tobyRecords.length - 1];
const detectedMistake = lastTobyRecord === erroneousRecord;

assert.strictEqual(detectedMistake, true);
console.log(
    `[Error detectado] La última atención en Toby (${lastTobyRecord.attention.reason}) no corresponde a esa mascota.`
);

// 4. Corrección con deshacer(): revierte el registro erróneo y pasa la acción a redoStack
const undoneAction = editor.deshacer();
assert.ok(undoneAction);
assert.strictEqual(getPetRecords(editor, "Toby").length, tobyCountBeforeMistake);
assert.strictEqual(editor.redoStack.tamanio(), 1);

console.log(
    `[Deshacer aplicado] Se revirtió "${undoneAction.description}". Toby vuelve a tener ${getPetRecords(editor, "Toby").length} registro(s).`
);

// 5. Registro correcto: se agrega la atención en "Max" (esto también limpia redoStack)
const correctedRecord = editor.agregar("Max", {
    type: "general",
    reason: "Post-vaccine check",
    note: "Corrected assignment to Max",
});

assert.strictEqual(getPetRecords(editor, "Max").length, maxCountBeforeMistake + 1);
assert.strictEqual(editor.redoStack.estaVacia(), true);
assert.strictEqual(editor.undoStack.tamanio(), undoCountBeforeMistake + 1);

console.log(
    `[Corrección completada] Atención "${correctedRecord.attention.reason}" registrada en Max. Max tiene ${getPetRecords(editor, "Max").length} registro(s) y redoStack quedó vacía.`
);
console.log(`Total de atenciones atendidas en la mañana del sábado: ${schedule.length}`);
const Reception = require("./Recepcion");
const ClinicalEditor = require("./Editor");

const CONSULTATION_DURATION_MINUTES = 20;

function parseTimeToMinutes(timeStr) {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 60 + minutes;
}

function formatMinutesToTime(totalMinutes) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

function calculateAverageWaitByType(schedule, type) {
    const matching = schedule.filter((item) => item.type === type);
    if (matching.length === 0) {
        return 0;
    }

    const totalWait = matching.reduce((sum, item) => sum + item.waitMinutes, 0);
    return totalWait / matching.length;
}

function getPetHistoryEntries(editor, petName) {
    const records = editor && editor.registry && editor.registry.records;
    if (!records) {
        return [];
    }

    if (records instanceof Map) {
        const list = records.get(petName);
        if (!list) return [];
        if (Array.isArray(list)) return list;
        if (typeof list.iterate === "function") {
            const items = [];
            list.iterate((item) => items.push(item));
            return items;
        }
    }

    if (Array.isArray(records)) {
        return records.filter((item) => item && item.pet === petName);
    }

    if (typeof records === "object" && Array.isArray(records[petName])) {
        return records[petName];
    }

    return [];
}

function getAllPetNames(editor, schedule) {
    const names = new Set();
    const records = editor && editor.registry && editor.registry.records;

    if (records instanceof Map) {
        for (const petName of records.keys()) {
            names.add(petName);
        }
    } else if (records && typeof records === "object") {
        for (const petName of Object.keys(records)) {
            names.add(petName);
        }
    }

    for (const item of schedule) {
        names.add(item.pet);
    }

    return Array.from(names);
}

function printEndOfMorningReport(schedule, editor) {
    console.log("\n=== REPORTE DE ATENCIÓN (ORDEN, HORAS Y ESPERAS) ===");
    for (const item of schedule) {
        console.log(
            `#${item.order} | ${item.pet} (${item.type}) | Llegada: ${item.arrivalTime} | Consulta: ${item.startTime}–${item.endTime} | Espera: ${item.waitMinutes} min`
        );
    }

    const totalWait = schedule.reduce((acc, item) => acc + item.waitMinutes, 0);
    const avgWait = schedule.length > 0 ? totalWait / schedule.length : 0;
    const avgUrgentWait = calculateAverageWaitByType(schedule, "urgent");
    const avgGeneralWait = calculateAverageWaitByType(schedule, "general");

    console.log(`\nTiempo total de espera: ${totalWait} minutos`);
    console.log(`Promedio de espera (todas): ${avgWait.toFixed(1)} minutos`);
    console.log(`Promedio de espera (urgentes): ${avgUrgentWait.toFixed(1)} minutos`);
    console.log(`Promedio de espera (generales): ${avgGeneralWait.toFixed(1)} minutos`);

    console.log("\n=== HISTORIAL ACTUALIZADO DE MASCOTAS ATENDIDAS ===");
    const petNames = getAllPetNames(editor, schedule);
    for (const petName of petNames) {
        const entries = getPetHistoryEntries(editor, petName);
        console.log(`\nMascota: ${petName} (${entries.length} atención(es))`);
        if (entries.length === 0) {
            console.log("  - Sin atenciones registradas.");
            continue;
        }
        entries.forEach((entry, index) => {
            const att = entry && entry.attention ? entry.attention : entry;
            console.log(
                `  ${index + 1}. [${att.startTime || ""}–${att.endTime || ""}] ${att.reason || "Consulta"} (${att.type || "general"}) — Espera: ${att.waitMinutes ?? 0} min`
            );
        });
    }

    console.log(`\nAcciones en undoStack: ${editor.undoStack.tamanio()}`);
}

function simulateMorning({
    turns = [],
    durationMinutes = CONSULTATION_DURATION_MINUTES,
    reception = new Reception(),
    editor = new ClinicalEditor(),
} = {}) {
    if (!Array.isArray(turns)) {
        throw new TypeError("turns must be an array");
    }

    const sortedTurns = turns
        .map((turn, index) => ({
            turn,
            arrivalMinutes: parseTimeToMinutes(turn.arrivalTime),
            originalIndex: index,
        }))
        .sort((a, b) => a.arrivalMinutes - b.arrivalMinutes || a.originalIndex - b.originalIndex);

    const results = [];
    let arrivalIndex = 0;
    let roomFreeAt = 0;
    let currentTime = sortedTurns.length > 0 ? sortedTurns[0].arrivalMinutes : 0;

    while (arrivalIndex < sortedTurns.length || !reception.estaVacia()) {
        const nextArrivalMinutes =
            arrivalIndex < sortedTurns.length ? sortedTurns[arrivalIndex].arrivalMinutes : Infinity;

        if (reception.estaVacia() && nextArrivalMinutes > currentTime) {
            currentTime = nextArrivalMinutes;
        } else if (!reception.estaVacia()) {
            const nextEventTime = Math.min(nextArrivalMinutes, roomFreeAt);
            if (nextEventTime > currentTime) {
                currentTime = nextEventTime;
            }
        }

        // Register all arrivals up to currentTime
        while (
            arrivalIndex < sortedTurns.length &&
            sortedTurns[arrivalIndex].arrivalMinutes <= currentTime
        ) {
            reception.registrarLlegada(sortedTurns[arrivalIndex].turn);
            arrivalIndex += 1;
        }

        // Call the next patient when the consultation room is free
        if (currentTime >= roomFreeAt && !reception.estaVacia()) {
            const nextPatient = reception.llamarSiguiente();
            const arrivalMinutes = parseTimeToMinutes(nextPatient.arrivalTime);
            const startMinutes = currentTime;
            const endMinutes = startMinutes + durationMinutes;
            const waitMinutes = startMinutes - arrivalMinutes;
            const startTimeStr = formatMinutesToTime(startMinutes);
            const endTimeStr = formatMinutesToTime(endMinutes);

            roomFreeAt = endMinutes;

            // Register completed attention in the pet's history via Editor
            const registeredRecord = editor.agregar(nextPatient.pet, {
                order: results.length + 1,
                type: nextPatient.type,
                reason: nextPatient.reason,
                arrivalTime: nextPatient.arrivalTime,
                startTime: startTimeStr,
                endTime: endTimeStr,
                waitMinutes,
            });

            results.push({
                order: results.length + 1,
                pet: nextPatient.pet,
                type: nextPatient.type,
                reason: nextPatient.reason,
                arrivalTime: nextPatient.arrivalTime,
                startTime: startTimeStr,
                endTime: endTimeStr,
                waitMinutes,
                record: registeredRecord,
            });
        }
    }

    return results;
}

const saturdayMorningTurns = [
    { pet: "Toby", type: "general", arrivalTime: "08:00", reason: "Vaccine checkup" },
    { pet: "Max", type: "general", arrivalTime: "08:05", reason: "Skin check" },
    { pet: "Luna", type: "urgent", arrivalTime: "08:10", reason: "Poisoning" },
    { pet: "Simón", type: "general", arrivalTime: "08:20", reason: "Nail trim" },
    { pet: "Kira", type: "urgent", arrivalTime: "08:25", reason: "Paw injury" },
    { pet: "Nala", type: "general", arrivalTime: "08:40", reason: "Deworming" },
    { pet: "Rocky", type: "urgent", arrivalTime: "09:00", reason: "Difficulty breathing" },
];

if (require.main === module) {
    const editor = new ClinicalEditor();
    const schedule = simulateMorning({ turns: saturdayMorningTurns, editor });
    printEndOfMorningReport(schedule, editor);
}

module.exports = {
    simulateMorning,
    printEndOfMorningReport,
    saturdayMorningTurns,
    parseTimeToMinutes,
    formatMinutesToTime,
    calculateAverageWaitByType,
};
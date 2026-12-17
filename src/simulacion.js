const Reception = require("./Recepcion");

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

function simulateMorning({
    turns = [],
    durationMinutes = CONSULTATION_DURATION_MINUTES,
    reception = new Reception(),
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

            roomFreeAt = endMinutes;

            results.push({
                order: results.length + 1,
                pet: nextPatient.pet,
                type: nextPatient.type,
                reason: nextPatient.reason,
                arrivalTime: nextPatient.arrivalTime,
                startTime: formatMinutesToTime(startMinutes),
                endTime: formatMinutesToTime(endMinutes),
                waitMinutes,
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

const schedule = simulateMorning({ turns: saturdayMorningTurns });

console.log("\n=== Morning Simulation (Real-Time Arrivals & Room Free Events) ===");
for (const item of schedule) {
    console.log(
        `${item.pet} | Arrival: ${item.arrivalTime} | Consultation: ${item.startTime} | Wait: ${item.waitMinutes} min`
    );
}

const totalWait = schedule.reduce((acc, item) => acc + item.waitMinutes, 0);
const avgWait = schedule.length > 0 ? totalWait / schedule.length : 0;
const avgUrgentWait = calculateAverageWaitByType(schedule, "urgent");
const avgGeneralWait = calculateAverageWaitByType(schedule, "general");

console.log(`\nTotal wait time: ${totalWait} minutes`);
console.log(`Average wait time (all): ${avgWait.toFixed(1)} minutes`);
console.log(`Average wait time (urgent): ${avgUrgentWait.toFixed(1)} minutes`);
console.log(`Average wait time (general): ${avgGeneralWait.toFixed(1)} minutes`);

module.exports = {
    simulateMorning,
    saturdayMorningTurns,
    parseTimeToMinutes,
    formatMinutesToTime,
    calculateAverageWaitByType,
};
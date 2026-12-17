const ClinicalRegistry = require("./ClinicalRegistry");

function seedClinicRecords(registry) {
    // Lola (cat)
    registry.registerRecord("Lola", {
        species: "cat",
        date: "02/02",
        motive: "Annual vaccination",
        veterinarian: "Dra. Ríos",
        cost: 85000,
    });
    registry.registerRecord("Lola", {
        species: "cat",
        date: "15/03",
        motive: "Weight check",
        veterinarian: "Dr. Gómez",
        cost: 40000,
    });
    registry.registerRecord("Lola", {
        species: "cat",
        date: "20/05",
        motive: "Dental cleaning",
        veterinarian: "Dra. Ríos",
        cost: 150000,
    });

    // Toby (dog)
    registry.registerRecord("Toby", {
        species: "dog",
        date: "10/01",
        motive: "Limping consultation",
        veterinarian: "Dr. Gómez",
        cost: 60000,
    });
    registry.registerRecord("Toby", {
        species: "dog",
        date: "12/01",
        motive: "Leg X-ray",
        veterinarian: "Dr. Gómez",
        cost: 120000,
    });
    registry.registerRecord("Toby", {
        species: "dog",
        date: "05/04",
        motive: "Annual vaccination",
        veterinarian: "Dra. Ríos",
        cost: 85000,
    });

    // Mía (cat)
    registry.registerRecord("Mía", {
        species: "cat",
        date: "18/02",
        motive: "Spaying / neutering",
        veterinarian: "Dra. Ríos",
        cost: 280000,
    });
    registry.registerRecord("Mía", {
        species: "cat",
        date: "25/02",
        motive: "Post-surgical checkup",
        veterinarian: "Dra. Ríos",
        cost: 0,
    });
}

function findLastVaccination(history) {
    if (!history || history.empty()) {
        return null;
    }

    let lastVaccination = null;
    history.iterate((record) => {
        const isVaccination =
            typeof record.motive === "string" &&
            record.motive.toLowerCase().includes("vaccination");

        if (isVaccination) {
            lastVaccination = record;
        }
    });

    // Also verified via list search predicate
    const hasVaccination = history.find(
        (record) =>
            typeof record.motive === "string" &&
            record.motive.toLowerCase().includes("vaccination")
    );

    return hasVaccination ? lastVaccination : null;
}

function formatVaccinationLabel(vaccination) {
    if (!vaccination) {
        return "sin registro";
    }
    return `${vaccination.date} — ${vaccination.motive} (${vaccination.veterinarian})`;
}

function generatePetReport(registry, petName) {
    const history = registry.getHistory(petName);

    if (!history || history.empty()) {
        console.log(`\n=== Clinical Report: ${petName} ===`);
        console.log("No records available.");
        console.log("Last vaccination: sin registro");
        console.log("Total records: 0 | Total cost: $0");
        return { petName, recordCount: 0, totalCost: 0, lastVaccination: null };
    }

    let totalCost = 0;
    console.log(`\n=== Clinical Report: ${petName} ===`);

    history.iterate((record, index) => {
        totalCost += record.cost;
        console.log(
            `${index + 1}. Date: ${record.date} | Motive: ${record.motive} | Vet: ${record.veterinarian} | Cost: $${record.cost.toLocaleString("es-CO")}`
        );
    });

    const lastVaccination = findLastVaccination(history);
    const recordCount = history.returnLength();

    console.log(`Last vaccination: ${formatVaccinationLabel(lastVaccination)}`);
    console.log(`Total records: ${recordCount} | Total cost: $${totalCost.toLocaleString("es-CO")}`);

    return { petName, recordCount, totalCost, lastVaccination };
}

function generateClinicReport(registry) {
    const petNames = registry.getPetNames();
    let clinicTotalCost = 0;
    let clinicTotalRecords = 0;

    for (const petName of petNames) {
        const summary = generatePetReport(registry, petName);
        clinicTotalCost += summary.totalCost;
        clinicTotalRecords += summary.recordCount;
    }

    console.log("\n========================================");
    console.log(`Clinic total records: ${clinicTotalRecords}`);
    console.log(`Clinic grand total cost: $${clinicTotalCost.toLocaleString("es-CO")}`);
    console.log("========================================");
}

const registry = new ClinicalRegistry();
seedClinicRecords(registry);
generateClinicReport(registry);

module.exports = {
    seedClinicRecords,
    findLastVaccination,
    formatVaccinationLabel,
    generatePetReport,
    generateClinicReport,
};
const LinkedList = require("./ListaEnlazada");

class ClinicalRegistry {
    constructor() {
        this.histories = new Map();
    }

    getOrCreateHistory(petName) {
        if (!petName || typeof petName !== "string") {
            throw new TypeError("Pet name must be a non-empty string");
        }

        if (!this.histories.has(petName)) {
            this.histories.set(petName, new LinkedList());
        }

        return this.histories.get(petName);
    }

    addRecord(petName, species, record) {
        const history = this.getOrCreateHistory(petName);
        history.addEnd({
            pet: petName,
            species,
            ...record,
        });
    }

    registerRecord(petName, record) {
        if (!petName || typeof petName !== "string") {
            throw new TypeError("Pet name must be a non-empty string");
        }

        if (!record || typeof record !== "object") {
            throw new TypeError("Record must be a valid object");
        }

        const history = this.getOrCreateHistory(petName);
        history.addEnd({
            pet: petName,
            ...record,
        });
    }

    getHistory(petName) {
        return this.histories.get(petName) || null;
    }

    hasPet(petName) {
        return this.histories.has(petName);
    }

    getPetNames() {
        return Array.from(this.histories.keys());
    }
}

const clinicRegistry = new ClinicalRegistry();

clinicRegistry.addRecord("Lola", "cat", {
    date: "02/02",
    motive: "Annual vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000,
});
clinicRegistry.addRecord("Lola", "cat", {
    date: "15/03",
    motive: "Weight check",
    veterinarian: "Dr. Gómez",
    cost: 40000,
});
clinicRegistry.addRecord("Lola", "cat", {
    date: "20/05",
    motive: "Dental cleaning",
    veterinarian: "Dra. Ríos",
    cost: 150000,
});

clinicRegistry.addRecord("Toby", "dog", {
    date: "10/01",
    motive: "Limping consultation",
    veterinarian: "Dr. Gómez",
    cost: 60000,
});
clinicRegistry.addRecord("Toby", "dog", {
    date: "12/01",
    motive: "Leg X-ray",
    veterinarian: "Dr. Gómez",
    cost: 120000,
});
clinicRegistry.addRecord("Toby", "dog", {
    date: "05/04",
    motive: "Annual vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000,
});

clinicRegistry.addRecord("Mía", "cat", {
    date: "18/02",
    motive: "Spaying / neutering",
    veterinarian: "Dra. Ríos",
    cost: 280000,
});
clinicRegistry.addRecord("Mía", "cat", {
    date: "25/02",
    motive: "Post-surgical checkup",
    veterinarian: "Dra. Ríos",
    cost: 0,
});

// Appends extra visits using registerRecord on the same registry instance
clinicRegistry.registerRecord("Lola", {
    species: "cat",
    date: "10/06",
    motive: "Deworming",
    veterinarian: "Dra. Ríos",
    cost: 35000,
});

console.log("Registered pets:", clinicRegistry.getPetNames());
console.log("Lola records:", clinicRegistry.getHistory("Lola").toArray());

module.exports = ClinicalRegistry;
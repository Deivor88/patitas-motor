const node = require("../src/Nodo.js");

const vaccination = new node({
    date: "02/02",
    motive: "annual vaccination",
    veterinarian: "Dra. Ríos",
    cost: 85000,
});

const weight = new node({
    date: "15/03",
    motive: "control weight",
    veterinarian: "Dr. Gomez",
    cost: 50000,
});

const dental_cleaning = new node({
    date: "20/05",
    motive: "dental cleaning",
    veterinarian: "Dra. Ríos",
    cost: 150000,
});

vaccination.next = weight;
weight.next = dental_cleaning;
dental_cleaning.next = null;

let header = vaccination;

let current = header;
while (current !== null) {
    console.log(current.data);
    current = current.next;
}

current = header;
let totalcost = 0;
while (current !== null) {
    totalcost += current.data.cost;
    current = current.next;
}

console.log("Total cost: " + totalcost);
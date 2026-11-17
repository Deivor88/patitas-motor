const node = require('../src/Nodo.js');

const vacunation = new node ({
    date: "02/02",
    motive: "annual vacunation",
    veterinary: "Dra. Ríos",
    cost: 85000
})

const weight = new node ({
    date: "15/03",
    motive: "control weight",
    veterinary: "Dr. Gomez",
    cost: 50000
})

const dental_cleaning = new node ({
    date: "20/05",
    motive: "dental cleaning",
    veterinary: "Dra. Ríos",
    cost: 150000
})  

vacunation.next = weight;
weight.next = dental_cleaning; 
dental_cleaning.next = null;

header = vacunation;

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



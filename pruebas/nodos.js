const Nodo = require("../src/estructuras/Nodo.js");

const nodoVacuna = new Nodo({
    fecha: "02/02",
    motivo: "Vacuna anual",
    veterinario: "Dra. Ríos",
    costo: 85000,
});
const nodoPeso = new Nodo({
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 50000,
});
const nodoLimpieza = new Nodo({
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
});

nodoVacuna.siguiente = nodoPeso;
nodoPeso.siguiente = nodoLimpieza;

let nodoActual = nodoVacuna;
while (nodoActual !== null) {
    console.log(nodoActual.dato);
    nodoActual = nodoActual.siguiente;
}

nodoActual = nodoVacuna;
let costoTotal = 0;
while (nodoActual !== null) {
    costoTotal += nodoActual.dato.costo;
    nodoActual = nodoActual.siguiente;
}

console.log("Costo total: " + costoTotal);
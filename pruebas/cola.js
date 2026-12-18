const Cola = require("../src/estructuras/Cola");

function afirmar(condicion, mensaje) {
    if (!condicion) {
        throw new Error(mensaje);
    }
}

function verificarColaVacia(cola, paso) {
    afirmar(cola.estaVacia(), `[${paso}] la cola debe estar vacía`);
    afirmar(cola.tamanio() === 0, `[${paso}] el tamaño debe ser cero`);
    afirmar(cola.verFrente() === null, `[${paso}] el frente debe ser nulo`);
    afirmar(cola.frente === null, `[${paso}] la referencia frente debe ser nula`);
    afirmar(cola.final === null, `[${paso}] la referencia final debe ser nula`);
}

function ejecutarPruebasCola() {
    const colaRecepcion = new Cola();
    verificarColaVacia(colaRecepcion, "estado inicial");
    afirmar(colaRecepcion.desencolar() === null, "desencolar una cola vacía debe devolver nulo");
    verificarColaVacia(colaRecepcion, "después de desencolar la cola vacía");

    const turnos = [
        { mascota: "Lola", responsable: "Ana Martínez", horaLlegada: "08:05", motivo: "Vacuna anual" },
        { mascota: "Toby", responsable: "Carlos Gómez", horaLlegada: "08:12", motivo: "Consulta por cojera" },
        { mascota: "Mía", responsable: "Sofía Restrepo", horaLlegada: "08:19", motivo: "Control posoperatorio" },
        { mascota: "Max", responsable: "Diego Pérez", horaLlegada: "08:27", motivo: "Revisión de oído" },
        { mascota: "Luna", responsable: "Valentina Ruiz", horaLlegada: "08:34", motivo: "Desparasitación" },
    ];

    turnos.forEach((turno, indice) => {
        colaRecepcion.encolar(turno);
        afirmar(colaRecepcion.tamanio() === indice + 1, `tamaño incorrecto después de encolar ${turno.mascota}`);
        afirmar(!colaRecepcion.estaVacia(), "la cola no debe estar vacía después de encolar");
        afirmar(
            colaRecepcion.verFrente().mascota === turnos[0].mascota,
            "el frente debe conservar la primera mascota"
        );
    });

    console.log("Se encolaron cinco turnos. Tamaño actual:", colaRecepcion.tamanio());

    for (let indice = 0; indice < turnos.length; indice += 1) {
        const turnoEsperado = turnos[indice];
        const siguienteEnFila = colaRecepcion.verFrente();
        afirmar(siguienteEnFila.mascota === turnoEsperado.mascota, "el orden PEPS del frente no coincide");

        const turnoLlamado = colaRecepcion.desencolar();
        afirmar(turnoLlamado.mascota === turnoEsperado.mascota, "se desencoló una mascota incorrecta");
        afirmar(turnoLlamado.responsable === turnoEsperado.responsable, "el responsable no coincide");
        afirmar(turnoLlamado.horaLlegada === turnoEsperado.horaLlegada, "la hora de llegada no coincide");
        afirmar(turnoLlamado.motivo === turnoEsperado.motivo, "el motivo no coincide");
        afirmar(
            colaRecepcion.tamanio() === turnos.length - indice - 1,
            "el tamaño restante de la cola no coincide"
        );
    }

    verificarColaVacia(colaRecepcion, "después de desencolar los cinco turnos");
    afirmar(colaRecepcion.desencolar() === null, "desencolar después de vaciar debe devolver nulo");
    verificarColaVacia(colaRecepcion, "después de un desencolado adicional");

    console.log("OK | pruebas normales y de borde de la cola");
}

ejecutarPruebasCola();

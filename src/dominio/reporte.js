const RegistroClinico = require("./RegistroClinico");

function cargarRegistrosClinicosEjemplo(registro) {
    // Lola (gato)
    registro.registrarRegistro("Lola", {
        especie: "gato",
        fecha: "02/02",
        motivo: "Vacuna anual",
        veterinario: "Dra. Ríos",
        costo: 85000,
    });
    registro.registrarRegistro("Lola", {
        especie: "gato",
        fecha: "15/03",
        motivo: "Control de peso",
        veterinario: "Dr. Gómez",
        costo: 40000,
    });
    registro.registrarRegistro("Lola", {
        especie: "gato",
        fecha: "20/05",
        motivo: "Limpieza dental",
        veterinario: "Dra. Ríos",
        costo: 150000,
    });

    // Toby (perro)
    registro.registrarRegistro("Toby", {
        especie: "perro",
        fecha: "10/01",
        motivo: "Consulta por cojera",
        veterinario: "Dr. Gómez",
        costo: 60000,
    });
    registro.registrarRegistro("Toby", {
        especie: "perro",
        fecha: "12/01",
        motivo: "Radiografía de pata",
        veterinario: "Dr. Gómez",
        costo: 120000,
    });
    registro.registrarRegistro("Toby", {
        especie: "perro",
        fecha: "05/04",
        motivo: "Vacuna anual",
        veterinario: "Dra. Ríos",
        costo: 85000,
    });

    // Mía (gato)
    registro.registrarRegistro("Mía", {
        especie: "gato",
        fecha: "18/02",
        motivo: "Esterilización",
        veterinario: "Dra. Ríos",
        costo: 280000,
    });
    registro.registrarRegistro("Mía", {
        especie: "gato",
        fecha: "25/02",
        motivo: "Control posoperatorio",
        veterinario: "Dra. Ríos",
        costo: 0,
    });
}

function buscarUltimaVacuna(historial) {
    if (!historial || historial.estaVacia()) {
        return null;
    }

    let ultimaVacuna = null;
    historial.recorrer((registro) => {
        const esVacuna =
            typeof registro.motivo === "string" &&
            registro.motivo.toLowerCase().includes("vacuna");

        if (esVacuna) {
            ultimaVacuna = registro;
        }
    });

    const hayVacuna = historial.buscar(
        (registro) =>
            typeof registro.motivo === "string" &&
            registro.motivo.toLowerCase().includes("vacuna")
    );

    return hayVacuna ? ultimaVacuna : null;
}

function formatearEtiquetaVacuna(vacuna) {
    if (!vacuna) {
        return "sin registro";
    }
    return `${vacuna.fecha} — ${vacuna.motivo} (${vacuna.veterinario})`;
}

function generarInformeMascota(registro, nombreMascota) {
    const historial = registro.obtenerHistorial(nombreMascota);

    if (!historial || historial.estaVacia()) {
        console.log(`\n=== Historial clínico: ${nombreMascota} ===`);
        console.log("No hay atenciones registradas.");
        console.log("Última vacuna: sin registro");
        console.log("Atenciones totales: 0 | Costo total: $0");
        return { nombreMascota, cantidadRegistros: 0, costoTotal: 0, ultimaVacuna: null };
    }

    let costoTotal = 0;
    console.log(`\n=== Historial clínico: ${nombreMascota} ===`);

    historial.recorrer((registro, indice) => {
        costoTotal += registro.costo;
        console.log(
            `${indice + 1}. Fecha: ${registro.fecha} | Motivo: ${registro.motivo} | Veterinario: ${registro.veterinario} | Costo: $${registro.costo.toLocaleString("es-CO")}`
        );
    });

    const ultimaVacuna = buscarUltimaVacuna(historial);
    const cantidadRegistros = historial.obtenerTamanio();

    console.log(`Última vacuna: ${formatearEtiquetaVacuna(ultimaVacuna)}`);
    console.log(`Atenciones totales: ${cantidadRegistros} | Costo total: $${costoTotal.toLocaleString("es-CO")}`);

    return { nombreMascota, cantidadRegistros, costoTotal, ultimaVacuna };
}

function generarInformeClinica(registro) {
    const nombresMascotas = registro.obtenerNombresMascotas();
    let costoTotalClinica = 0;
    let cantidadRegistrosClinica = 0;

    for (const nombreMascota of nombresMascotas) {
        const resumen = generarInformeMascota(registro, nombreMascota);
        costoTotalClinica += resumen.costoTotal;
        cantidadRegistrosClinica += resumen.cantidadRegistros;
    }

    console.log("\n========================================");
    console.log(`Atenciones totales de la clínica: ${cantidadRegistrosClinica}`);
    console.log(`Costo total de la clínica: $${costoTotalClinica.toLocaleString("es-CO")}`);
    console.log("========================================");
}

if (require.main === module) {
    const registro = new RegistroClinico();
    cargarRegistrosClinicosEjemplo(registro);
    generarInformeClinica(registro);
}

module.exports = {
    cargarRegistrosClinicosEjemplo,
    buscarUltimaVacuna,
    formatearEtiquetaVacuna,
    generarInformeMascota,
    generarInformeClinica,
};
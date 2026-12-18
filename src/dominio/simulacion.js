const Recepcion = require("./Recepcion");
const EditorClinico = require("./EditorClinico");

const DURACION_ATENCION_MINUTOS = 20;

function convertirHoraAMinutos(textoHora) {
    const [horas, minutos] = textoHora.split(":").map(Number);
    return horas * 60 + minutos;
}

function formatearMinutosAHora(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function calcularEsperaPromedioPorTipo(horario, tipo) {
    const coincidencias = horario.filter((elemento) => elemento.tipo === tipo);
    if (coincidencias.length === 0) {
        return 0;
    }

    const esperaTotal = coincidencias.reduce((suma, elemento) => suma + elemento.minutosEspera, 0);
    return esperaTotal / coincidencias.length;
}

function obtenerEntradasHistorialMascota(editor, nombreMascota) {
    const registros = editor && editor.registro && editor.registro.registros;
    if (!registros) {
        return [];
    }

    if (registros instanceof Map) {
        const lista = registros.get(nombreMascota);
        if (!lista) return [];
        if (Array.isArray(lista)) return lista;
        if (typeof lista.recorrer === "function") {
            const elementos = [];
            lista.recorrer((elemento) => elementos.push(elemento));
            return elementos;
        }
    }

    if (Array.isArray(registros)) {
        return registros.filter((elemento) => elemento && elemento.mascota === nombreMascota);
    }

    if (typeof registros === "object" && Array.isArray(registros[nombreMascota])) {
        return registros[nombreMascota];
    }

    return [];
}

function obtenerNombresTodasMascotas(editor, horario) {
    const nombres = new Set();
    const registros = editor && editor.registro && editor.registro.registros;

    if (registros instanceof Map) {
        for (const nombreMascota of registros.keys()) {
            nombres.add(nombreMascota);
        }
    } else if (registros && typeof registros === "object") {
        for (const nombreMascota of Object.keys(registros)) {
            nombres.add(nombreMascota);
        }
    }

    for (const elemento of horario) {
        nombres.add(elemento.mascota);
    }

    return Array.from(nombres);
}

function imprimirInformeFinalManana(horario, editor) {
    console.log("\n=== REPORTE DE ATENCIÓN (ORDEN, HORAS Y ESPERAS) ===");
    for (const elemento of horario) {
        console.log(
            `#${elemento.orden} | ${elemento.mascota} (${elemento.tipo}) | Llegada: ${elemento.horaLlegada} | Consulta: ${elemento.horaInicio}–${elemento.horaFin} | Espera: ${elemento.minutosEspera} min`
        );
    }

    const esperaTotal = horario.reduce((acumulado, elemento) => acumulado + elemento.minutosEspera, 0);
    const esperaPromedio = horario.length > 0 ? esperaTotal / horario.length : 0;
    const esperaPromedioUrgente = calcularEsperaPromedioPorTipo(horario, "urgente");
    const esperaPromedioGeneral = calcularEsperaPromedioPorTipo(horario, "general");

    console.log(`\nTiempo total de espera: ${esperaTotal} minutos`);
    console.log(`Promedio de espera (todas): ${esperaPromedio.toFixed(1)} minutos`);
    console.log(`Promedio de espera (urgentes): ${esperaPromedioUrgente.toFixed(1)} minutos`);
    console.log(`Promedio de espera (generales): ${esperaPromedioGeneral.toFixed(1)} minutos`);

    console.log("\n=== HISTORIAL ACTUALIZADO DE MASCOTAS ATENDIDAS ===");
    const nombresMascotas = obtenerNombresTodasMascotas(editor, horario);
    for (const nombreMascota of nombresMascotas) {
        const entradas = obtenerEntradasHistorialMascota(editor, nombreMascota);
        console.log(`\nMascota: ${nombreMascota} (${entradas.length} atención(es))`);
        if (entradas.length === 0) {
            console.log("  - Sin atenciones registradas.");
            continue;
        }
        entradas.forEach((entrada, indice) => {
            const atencion = entrada && entrada.atencion ? entrada.atencion : entrada;
            console.log(
                `  ${indice + 1}. [${atencion.horaInicio || ""}–${atencion.horaFin || ""}] ${atencion.motivo || "Consulta"} (${atencion.tipo || "general"}) — Espera: ${atencion.minutosEspera ?? 0} min`
            );
        });
    }

    console.log(`\nAcciones pendientes para deshacer: ${editor.pilaDeshacer.tamanio()}`);
}

function simularManana({
    turnos = [],
    duracionMinutos = DURACION_ATENCION_MINUTOS,
    recepcion = new Recepcion(),
    editor = new EditorClinico(),
} = {}) {
    if (!Array.isArray(turnos)) {
        throw new TypeError("Los turnos deben proporcionarse en un arreglo.");
    }

    const turnosOrdenados = turnos
        .map((turno, indice) => ({
            turno,
            minutosLlegada: convertirHoraAMinutos(turno.horaLlegada),
            indiceOriginal: indice,
        }))
        .sort((a, b) => a.minutosLlegada - b.minutosLlegada || a.indiceOriginal - b.indiceOriginal);

    const resultados = [];
    let indiceLlegada = 0;
    let consultorioLibreDesde = 0;
    let horaActual = turnosOrdenados.length > 0 ? turnosOrdenados[0].minutosLlegada : 0;

    while (indiceLlegada < turnosOrdenados.length || !recepcion.estaVacia()) {
        const minutosProximaLlegada =
            indiceLlegada < turnosOrdenados.length ? turnosOrdenados[indiceLlegada].minutosLlegada : Infinity;

        if (recepcion.estaVacia() && minutosProximaLlegada > horaActual) {
            horaActual = minutosProximaLlegada;
        } else if (!recepcion.estaVacia()) {
            const minutosProximoEvento = Math.min(minutosProximaLlegada, consultorioLibreDesde);
            if (minutosProximoEvento > horaActual) {
                horaActual = minutosProximoEvento;
            }
        }

        // Registra todas las llegadas ocurridas hasta la hora actual.
        while (
            indiceLlegada < turnosOrdenados.length &&
            turnosOrdenados[indiceLlegada].minutosLlegada <= horaActual
        ) {
            recepcion.registrarLlegada(turnosOrdenados[indiceLlegada].turno);
            indiceLlegada += 1;
        }

        // Llama a la siguiente mascota cuando queda libre el consultorio.
        if (horaActual >= consultorioLibreDesde && !recepcion.estaVacia()) {
            const siguienteMascota = recepcion.llamarSiguiente();
            const minutosLlegada = convertirHoraAMinutos(siguienteMascota.horaLlegada);
            const minutosInicio = horaActual;
            const minutosFin = minutosInicio + duracionMinutos;
            const minutosEspera = minutosInicio - minutosLlegada;
            const horaInicioTexto = formatearMinutosAHora(minutosInicio);
            const horaFinTexto = formatearMinutosAHora(minutosFin);

            consultorioLibreDesde = minutosFin;

            // Registra la atención completada en el historial mediante el editor.
            const registroCreado = editor.agregar(siguienteMascota.mascota, {
                orden: resultados.length + 1,
                tipo: siguienteMascota.tipo,
                motivo: siguienteMascota.motivo,
                horaLlegada: siguienteMascota.horaLlegada,
                horaInicio: horaInicioTexto,
                horaFin: horaFinTexto,
                minutosEspera,
            });

            resultados.push({
                orden: resultados.length + 1,
                mascota: siguienteMascota.mascota,
                tipo: siguienteMascota.tipo,
                motivo: siguienteMascota.motivo,
                horaLlegada: siguienteMascota.horaLlegada,
                horaInicio: horaInicioTexto,
                horaFin: horaFinTexto,
                minutosEspera,
                registro: registroCreado,
            });
        }
    }

    return resultados;
}

const turnosSabadoManana = [
    { mascota: "Toby", tipo: "general", horaLlegada: "08:00", motivo: "Control de vacunas" },
    { mascota: "Max", tipo: "general", horaLlegada: "08:05", motivo: "Revisión de piel" },
    { mascota: "Luna", tipo: "urgente", horaLlegada: "08:10", motivo: "Intoxicación" },
    { mascota: "Simón", tipo: "general", horaLlegada: "08:20", motivo: "Corte de uñas" },
    { mascota: "Kira", tipo: "urgente", horaLlegada: "08:25", motivo: "Lesión en una pata" },
    { mascota: "Nala", tipo: "general", horaLlegada: "08:40", motivo: "Desparasitación" },
    { mascota: "Rocky", tipo: "urgente", horaLlegada: "09:00", motivo: "Dificultad para respirar" },
];

if (require.main === module) {
    const editor = new EditorClinico();
    const horario = simularManana({ turnos: turnosSabadoManana, editor });
    imprimirInformeFinalManana(horario, editor);
}

module.exports = {
    simularManana,
    imprimirInformeFinalManana,
    turnosSabadoManana,
    convertirHoraAMinutos,
    formatearMinutosAHora,
    calcularEsperaPromedioPorTipo,
};
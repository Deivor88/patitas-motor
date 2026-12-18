const afirmar = require("assert");
const EditorClinico = require("../src/dominio/EditorClinico");
const { simularManana, turnosSabadoManana } = require("../src/dominio/simulacion");

function obtenerAtenciones(editor, nombreMascota) {
    const registros = editor.registro.registros;
    if (registros instanceof Map) {
        return registros.get(nombreMascota) || [];
    }
    if (Array.isArray(registros)) {
        return registros.filter((registro) => registro && registro.mascota === nombreMascota);
    }
    return [];
}

const editor = new EditorClinico();
const horario = simularManana({ turnos: turnosSabadoManana, editor });
const atencionesTobyAntes = obtenerAtenciones(editor, "Toby").length;
const atencionesMaxAntes = obtenerAtenciones(editor, "Max").length;
const accionesDeshacerAntes = editor.pilaDeshacer.tamanio();

console.log("\n=== SIMULACIÓN DEL ERROR Y SU CORRECCIÓN ===");
console.log(`Antes del error: Toby tiene ${atencionesTobyAntes} atención(es) y Max ${atencionesMaxAntes}.`);

const atencionErronea = editor.agregar("Toby", {
    tipo: "general",
    motivo: "Control posterior a la vacuna",
    nota: "Se registró en Toby por error, en lugar de Max.",
});
afirmar.strictEqual(obtenerAtenciones(editor, "Toby").length, atencionesTobyAntes + 1);

const atencionesToby = obtenerAtenciones(editor, "Toby");
const ultimaAtencionToby = atencionesToby[atencionesToby.length - 1];
afirmar.strictEqual(ultimaAtencionToby, atencionErronea);
console.log("Error detectado: la atención nueva se asignó a Toby.");

const accionDeshecha = editor.deshacer();
afirmar.ok(accionDeshecha);
afirmar.strictEqual(obtenerAtenciones(editor, "Toby").length, atencionesTobyAntes);
afirmar.strictEqual(editor.pilaRehacer.tamanio(), 1);
console.log(`Deshacer: se revirtió «${accionDeshecha.descripcion}».`);

const atencionCorregida = editor.agregar("Max", {
    tipo: "general",
    motivo: "Control posterior a la vacuna",
    nota: "Asignación corregida a Max.",
});
afirmar.strictEqual(obtenerAtenciones(editor, "Max").length, atencionesMaxAntes + 1);
afirmar.strictEqual(editor.pilaRehacer.estaVacia(), true);
afirmar.strictEqual(editor.pilaDeshacer.tamanio(), accionesDeshacerAntes + 1);
console.log(`Corrección: la atención quedó registrada en Max como «${atencionCorregida.atencion.motivo}».`);
console.log(`Atenciones simuladas en la mañana: ${horario.length}`);
console.log("OK | corrección de recepción con deshacer y rehacer");

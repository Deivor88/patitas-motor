const afirmar = require("assert");
const EditorClinico = require("../src/dominio/EditorClinico");

function obtenerAtenciones(editor, nombreMascota) {
    return editor.registro.registros.get(nombreMascota) || [];
}

function imprimirEstado(paso, editor, accion) {
    const estado = {};
    for (const [nombreMascota, atenciones] of editor.registro.registros.entries()) {
        estado[nombreMascota] = atenciones.map((registro) => registro.atencion);
    }

    console.log(`\n--- ${paso} ---`);
    if (accion) {
        console.log("Acción:", accion.descripcion);
    }
    console.log("Atenciones:", JSON.stringify(estado));
    console.log(`Pila para deshacer (${editor.pilaDeshacer.tamanio()})`);
    console.log(`Pila para rehacer (${editor.pilaRehacer.tamanio()})`);
}

const editor = new EditorClinico();
afirmar.strictEqual(editor.deshacer(), null);
afirmar.strictEqual(editor.rehacer(), null);
imprimirEstado("Estado inicial", editor);

editor.agregar("Lola", { id: "A", motivo: "Vacuna anual" });
imprimirEstado("Agregar A", editor);
afirmar.strictEqual(obtenerAtenciones(editor, "Lola").length, 1);

editor.agregar("Toby", { id: "B", motivo: "Control de peso" });
imprimirEstado("Agregar B", editor);
afirmar.strictEqual(editor.pilaDeshacer.tamanio(), 2);

const eliminada = editor.eliminar(
    "Lola",
    (registro) => registro.atencion && registro.atencion.id === "A"
);
imprimirEstado("Eliminar A", editor, eliminada && editor.pilaDeshacer.verTope());
afirmar.ok(eliminada);
afirmar.strictEqual(obtenerAtenciones(editor, "Lola").length, 0);

const deshacerEliminacion = editor.deshacer();
imprimirEstado("Deshacer la eliminación", editor, deshacerEliminacion);
afirmar.strictEqual(obtenerAtenciones(editor, "Lola").length, 1);

const deshacerAdicion = editor.deshacer();
imprimirEstado("Deshacer la adición de B", editor, deshacerAdicion);
afirmar.strictEqual(obtenerAtenciones(editor, "Toby").length, 0);

const rehacerAdicion = editor.rehacer();
imprimirEstado("Rehacer la adición de B", editor, rehacerAdicion);
afirmar.strictEqual(obtenerAtenciones(editor, "Toby").length, 1);

editor.agregar("Mía", { id: "C", motivo: "Limpieza dental" });
imprimirEstado("Agregar C y vaciar la pila para rehacer", editor);
afirmar.strictEqual(editor.pilaRehacer.estaVacia(), true);
afirmar.strictEqual(editor.rehacer(), null);
imprimirEstado("Intentar rehacer sin acciones disponibles", editor);

console.log("OK | pruebas normales y de borde del editor clínico");

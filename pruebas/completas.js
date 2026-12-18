const assert = require("assert");
const Nodo = require("../src/estructuras/Nodo");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/EditorClinico");
const { catalogo, contarServicios } = require("../src/dominio/catalogo");
const {
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango,
} = require("../src/dominio/busquedaCatalogo");
const { simularManana } = require("../src/dominio/simulacion");

const casos = [];

function agregarCaso(nombre, ejecutar) {
    casos.push({ nombre, ejecutar });
}

agregarCaso("Nodo: dato y enlace inicial", () => {
    const dato = { id: 1 };
    const elemento = new Nodo(dato);
    assert.strictEqual(elemento.dato, dato);
    assert.strictEqual(elemento.siguiente, null);
});

agregarCaso("ListaEnlazada: agrega, encuentra y elimina", () => {
    const lista = new ListaEnlazada();
    lista.agregarAlFinal({ id: "A" });
    lista.agregarAlFinal({ id: "B" });
    assert.strictEqual(lista.obtenerTamanio(), 2);
    assert.strictEqual(lista.buscar((registro) => registro.id === "B").id, "B");
    assert.strictEqual(lista.eliminar((registro) => registro.id === "A").id, "A");
    assert.deepStrictEqual(lista.aArreglo().map((registro) => registro.id), ["B"]);
});

agregarCaso("ListaEnlazada: vacía y operaciones sin coincidencia", () => {
    const lista = new ListaEnlazada();
    assert.strictEqual(lista.eliminarPrimero(), null);
    assert.strictEqual(lista.eliminarUltimo(), null);
    assert.strictEqual(lista.buscar(() => true), null);
    assert.strictEqual(lista.eliminar(() => true), null);
    assert.strictEqual(lista.insertarDespues(() => true, { id: "X" }), false);
    assert.strictEqual(lista.obtenerTamanio(), 0);
});

agregarCaso("ListaEnlazada: suma iterativa y recursiva de costos", () => {
    const lista = new ListaEnlazada();
    assert.strictEqual(lista.costoTotal(), 0);
    assert.strictEqual(lista.costoTotalRecursivo(), 0);
    lista.agregarAlFinal({ costo: 1500 });
    lista.agregarAlFinal({ precio: 2500 });
    assert.strictEqual(lista.costoTotal(), 4000);
    assert.strictEqual(lista.costoTotalRecursivo(), 4000);
    assert.strictEqual(lista.tamanioRecursivo(), 2);
    assert.strictEqual(lista.buscarRecursivo((registro) => registro.precio === 2500).precio, 2500);
});

agregarCaso("ListaEnlazada: imprime al revés sin elementos y con elementos", () => {
    const lista = new ListaEnlazada();
    const salida = [];
    const originalLog = console.log;
    try {
        console.log = (valor) => salida.push(valor);
        lista.imprimirAlReves();
        assert.deepStrictEqual(salida, []);
        lista.agregarAlFinal("A");
        lista.agregarAlFinal("B");
        lista.imprimirAlReves();
    } finally {
        console.log = originalLog;
    }
    assert.deepStrictEqual(salida, ["B", "A"]);
});

agregarCaso("Cola: conserva PEPS", () => {
    const cola = new Cola();
    cola.encolar("primero");
    cola.encolar("segundo");
    assert.strictEqual(cola.verFrente(), "primero");
    assert.strictEqual(cola.desencolar(), "primero");
    assert.strictEqual(cola.desencolar(), "segundo");
    assert.strictEqual(cola.estaVacia(), true);
});

agregarCaso("Cola: desencolar vacía", () => {
    const cola = new Cola();
    assert.strictEqual(cola.desencolar(), null);
    assert.strictEqual(cola.verFrente(), null);
    assert.strictEqual(cola.estaVacia(), true);
});

agregarCaso("Pila: conserva UEPS y limpia", () => {
    const pila = new Pila();
    pila.apilar("A");
    pila.apilar("B");
    assert.strictEqual(pila.verTope(), "B");
    assert.strictEqual(pila.desapilar(), "B");
    assert.strictEqual(pila.desapilar(), "A");
    pila.apilar("C");
    pila.limpiar();
    assert.strictEqual(pila.estaVacia(), true);
});

agregarCaso("Pila: desapilar vacía", () => {
    const pila = new Pila();
    assert.strictEqual(pila.desapilar(), null);
    assert.strictEqual(pila.verTope(), null);
    assert.strictEqual(pila.tamanio(), 0);
});

agregarCaso("RegistroClinico: crea y elimina atención", () => {
    const registroClinico = new RegistroClinico();
    const atencion = { mascota: "Lola", atencion: { id: "A1" } };
    registroClinico.agregarAtencion("Lola", atencion);
    assert.strictEqual(registroClinico.obtenerHistorial("Lola").obtenerTamanio(), 1);
    assert.strictEqual(
        registroClinico.eliminarAtencion("Lola", (elemento) => elemento === atencion),
        atencion
    );
    assert.strictEqual(registroClinico.obtenerHistorial("Lola").obtenerTamanio(), 0);
});

agregarCaso("RegistroClinico: mascota inexistente", () => {
    const registro = new RegistroClinico();
    assert.strictEqual(registro.obtenerHistorial("No existe"), null);
    assert.strictEqual(registro.eliminarAtencion("No existe", () => true), null);
    assert.deepStrictEqual(registro.obtenerNombresMascotas(), []);
});

agregarCaso("Recepcion: atiende urgente antes que general", () => {
    const recepcion = new Recepcion();
    recepcion.registrarLlegada({ mascota: "Lola", tipo: "general" });
    recepcion.registrarLlegada({ mascota: "Toby", tipo: "urgente" });
    assert.strictEqual(recepcion.llamarSiguiente().mascota, "Toby");
    assert.strictEqual(recepcion.llamarSiguiente().mascota, "Lola");
});

agregarCaso("Recepcion: no llama si está vacía", () => {
    const recepcion = new Recepcion();
    assert.strictEqual(recepcion.llamarSiguiente(), null);
    assert.strictEqual(recepcion.estaVacia(), true);
});

agregarCaso("Editor: deshace y rehace una atención", () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    editor.agregar("Lola", { id: "A1" });
    assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
    assert.strictEqual(editor.deshacer().tipo, "AGREGAR");
    assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 0);
    assert.strictEqual(editor.rehacer().tipo, "AGREGAR");
    assert.strictEqual(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
});

agregarCaso("Editor: deshacer y rehacer vacíos", () => {
    const editor = new Editor(new RegistroClinico());
    assert.strictEqual(editor.deshacer(), null);
    assert.strictEqual(editor.rehacer(), null);
});

agregarCaso("Catálogo: búsqueda, jerarquía, rango y paquete", () => {
    const servicio = buscarServicio(catalogo, "Cirugía de cataratas");
    assert.strictEqual(servicio.precio, 220000);
    assert.deepStrictEqual(rutaDeServicio(catalogo, servicio.nombre), [
        "Patitas",
        "Consultas",
        "Especializada",
        "Oftalmología",
        "Cirugía de cataratas",
    ]);
    assert.strictEqual(buscarServicio(catalogo, "Servicio inexistente"), null);
    assert.strictEqual(contarServicios(catalogo), 10);
    assert.strictEqual(precioPaquete(catalogo), 1368000);
    assert.ok(serviciosEnRango(catalogo, 50000, 60000).some((elemento) => elemento.nombre === "Consulta general"));
});

agregarCaso("Simulación: ordena llegadas y registra atenciones", () => {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);
    const horario = simularManana({
        editor,
        turnos: [
            { mascota: "Lola", tipo: "general", horaLlegada: "08:00", motivo: "Control" },
            { mascota: "Toby", tipo: "urgente", horaLlegada: "08:05", motivo: "Urgencia" },
        ],
    });
    assert.deepStrictEqual(horario.map((turno) => turno.mascota), ["Lola", "Toby"]);
    assert.deepStrictEqual(horario.map((turno) => turno.horaInicio), ["08:00", "08:20"]);
    assert.strictEqual(registro.obtenerHistorial("Toby").obtenerTamanio(), 1);
});

agregarCaso("Simulación: jornada vacía", () => {
    assert.deepStrictEqual(simularManana({ turnos: [] }), []);
});

let fallas = 0;
for (const casoDePrueba of casos) {
    try {
        casoDePrueba.ejecutar();
        console.log(`OK | ${casoDePrueba.nombre}`);
    } catch (error) {
        fallas += 1;
        console.error(`FALLA | ${casoDePrueba.nombre}: ${error.message}`);
    }
}

console.log(`${fallas === 0 ? "OK" : "FALLA"} | ${casos.length - fallas}/${casos.length} casos correctos`);
if (fallas > 0) {
    process.exitCode = 1;
}

const EditorClinico = require("./src/dominio/EditorClinico");
const RegistroClinico = require("./src/dominio/RegistroClinico");
const { cargarRegistrosClinicosEjemplo } = require("./src/dominio/reporte");
const { catalogo, listarCatalogo } = require("./src/dominio/catalogo");
const {
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
} = require("./src/dominio/busquedaCatalogo");
const {
    simularManana,
    turnosSabadoManana,
} = require("./src/dominio/simulacion");

const formatearMoneda = (cantidad) => `$${Number(cantidad).toLocaleString("es-CO")}`;

const registro = new RegistroClinico();
cargarRegistrosClinicosEjemplo(registro);
const editor = new EditorClinico(registro);

console.log("\n1. CATÁLOGO DE SERVICIOS");
listarCatalogo(catalogo);

console.log("\n2. SIMULACIÓN DE LA MAÑANA CON URGENCIAS");
const horario = simularManana({ turnos: turnosSabadoManana, editor });
for (const turno of horario) {
    const etiquetaTipo = turno.tipo === "urgente" ? "urgente" : "general";
    console.log(
        `#${turno.orden} ${turno.mascota} (${etiquetaTipo}) | llegó ${turno.horaLlegada} | atención ${turno.horaInicio}-${turno.horaFin} | espera ${turno.minutosEspera} min`
    );
}

console.log("\n3. CORRECCIÓN DE UNA ATENCIÓN CON DESHACER Y REHACER");
editor.agregar("Toby", {
    tipo: "general",
    motivo: "Control posterior a la vacuna (asignación equivocada)",
    horaLlegada: "10:20",
});
console.log("Se registró por error en Toby.");
editor.deshacer();
console.log("Deshacer: se retiró la atención equivocada.");

editor.agregar("Max", {
    tipo: "general",
    motivo: "Control posterior a la vacuna",
    horaLlegada: "10:20",
    horaInicio: "10:20",
    horaFin: "10:40",
    minutosEspera: 0,
});
console.log("Se registró correctamente en Max.");
editor.deshacer();
console.log("Deshacer de demostración: se retiró temporalmente la corrección.");
editor.rehacer();
console.log("Rehacer: la atención correcta de Max quedó restaurada.");

console.log("\n4. HISTORIALES FINALES");
for (const nombreMascota of registro.obtenerNombresMascotas()) {
    const historial = registro.obtenerHistorial(nombreMascota);
    const cantidad = historial.obtenerTamanio();
    console.log(`\n${nombreMascota} (${cantidad} ${cantidad === 1 ? "atención" : "atenciones"})`);
    historial.recorrer((registro, indice) => {
        const atencion = registro.atencion || registro;
        const momento = atencion.horaInicio
            ? `${atencion.horaInicio}-${atencion.horaFin}`
            : atencion.fecha || "fecha no registrada";
        const precio = Number.isFinite(Number(atencion.costo))
            ? formatearMoneda(atencion.costo)
            : "sin costo registrado";
        console.log(
            `  ${indice + 1}. ${momento} | ${atencion.motivo || "Consulta"} | ${precio}`
        );
    });
}

console.log("\n5. BÚSQUEDA DE SERVICIO, RUTA Y PRECIO DEL PAQUETE");
const nombreServicio = "Cirugía de cataratas";
const servicio = buscarServicio(catalogo, nombreServicio);
const ruta = rutaDeServicio(catalogo, nombreServicio);
if (!servicio || !ruta) {
    throw new Error(`No se encontró el servicio requerido: ${nombreServicio}`);
}
console.log(`Servicio: ${servicio.nombre}`);
console.log(`Ruta: ${ruta.join(" > ")}`);
console.log(`Precio del servicio: ${formatearMoneda(servicio.precio)}`);
console.log(`Precio del paquete con 10% de descuento: ${formatearMoneda(precioPaquete(catalogo))}`);

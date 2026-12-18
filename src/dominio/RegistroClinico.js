const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
        this.registros = this.historiales;
    }

    obtenerOCrearHistorial(nombreMascota) {
        if (!nombreMascota || typeof nombreMascota !== "string") {
            throw new TypeError("El nombre de la mascota debe ser una cadena no vacía.");
        }

        if (!this.historiales.has(nombreMascota)) {
            this.historiales.set(nombreMascota, new ListaEnlazada());
        }

        return this.historiales.get(nombreMascota);
    }

    agregarRegistro(nombreMascota, especie, registro) {
        const historial = this.obtenerOCrearHistorial(nombreMascota);
        historial.agregarAlFinal({
            mascota: nombreMascota,
            especie,
            ...registro,
        });
    }

    registrarRegistro(nombreMascota, registro) {
        if (!nombreMascota || typeof nombreMascota !== "string") {
            throw new TypeError("El nombre de la mascota debe ser una cadena no vacía.");
        }

        if (!registro || typeof registro !== "object") {
            throw new TypeError("La atención debe ser un objeto válido.");
        }

        const historial = this.obtenerOCrearHistorial(nombreMascota);
        historial.agregarAlFinal({
            mascota: nombreMascota,
            ...registro,
        });
    }

    agregarAtencion(nombreMascota, atencion) {
        if (!atencion || typeof atencion !== "object") {
            throw new TypeError("La atención debe ser un objeto válido.");
        }

        const historial = this.obtenerOCrearHistorial(nombreMascota);
        historial.agregarAlFinal(atencion);
        return atencion;
    }

    eliminarAtencion(nombreMascota, condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("El criterio debe ser una función.");
        }

        const historial = this.obtenerHistorial(nombreMascota);
        return historial ? historial.eliminar(condicion) : null;
    }

    obtenerHistorial(nombreMascota) {
        return this.historiales.get(nombreMascota) || null;
    }

    tieneMascota(nombreMascota) {
        return this.historiales.has(nombreMascota);
    }

    obtenerNombresMascotas() {
        return Array.from(this.historiales.keys());
    }
}

if (require.main === module) {
    const registroClinico = new RegistroClinico();

    registroClinico.agregarRegistro("Lola", "gato", {
        fecha: "02/02",
        motivo: "Vacuna anual",
        veterinario: "Dra. Ríos",
        costo: 85000,
    });
    registroClinico.agregarRegistro("Lola", "gato", {
        fecha: "15/03",
        motivo: "Control de peso",
        veterinario: "Dr. Gómez",
        costo: 40000,
    });
    registroClinico.agregarRegistro("Lola", "gato", {
        fecha: "20/05",
        motivo: "Limpieza dental",
        veterinario: "Dra. Ríos",
        costo: 150000,
    });
    registroClinico.agregarRegistro("Toby", "perro", {
        fecha: "10/01",
        motivo: "Consulta por cojera",
        veterinario: "Dr. Gómez",
        costo: 60000,
    });
    registroClinico.agregarRegistro("Toby", "perro", {
        fecha: "12/01",
        motivo: "Radiografía de pata",
        veterinario: "Dr. Gómez",
        costo: 120000,
    });
    registroClinico.agregarRegistro("Toby", "perro", {
        fecha: "05/04",
        motivo: "Vacuna anual",
        veterinario: "Dra. Ríos",
        costo: 85000,
    });
    registroClinico.agregarRegistro("Mía", "gato", {
        fecha: "18/02",
        motivo: "Esterilización",
        veterinario: "Dra. Ríos",
        costo: 280000,
    });
    registroClinico.agregarRegistro("Mía", "gato", {
        fecha: "25/02",
        motivo: "Control posoperatorio",
        veterinario: "Dra. Ríos",
        costo: 0,
    });
    registroClinico.registrarRegistro("Lola", {
        especie: "gato",
        fecha: "10/06",
        motivo: "Desparasitación",
        veterinario: "Dra. Ríos",
        costo: 35000,
    });

    console.log("Mascotas registradas:", registroClinico.obtenerNombresMascotas());
    console.log("Atenciones de Lola:", registroClinico.obtenerHistorial("Lola").aArreglo());
}

module.exports = RegistroClinico;
const { catalogo } = require("./catalogo");

// 1. Busca un servicio por nombre y detiene la recursión en cuanto lo encuentra
function buscarServicio(categoria, nombre) {
    if (!categoria || typeof nombre !== "string") return null;

    if (Array.isArray(categoria.servicios)) {
        for (const servicio of categoria.servicios) {
            if (servicio.nombre === nombre) {
                return servicio;
            }
        }
    }

    if (Array.isArray(categoria.subcategorias)) {
        for (const subcategoria of categoria.subcategorias) {
            const encontrada = buscarServicio(subcategoria, nombre);
            if (encontrada) {
                return encontrada;
            }
        }
    }

    return null;
}

// 2. Devuelve el arreglo con la ruta completa hasta el servicio o null si no existe
function rutaDeServicio(categoria, nombre) {
    if (!categoria || typeof nombre !== "string") return null;

    const rutaActual = categoria.nombre ? [categoria.nombre] : [];

    if (Array.isArray(categoria.servicios)) {
        for (const servicio of categoria.servicios) {
            if (servicio.nombre === nombre) {
                return [...rutaActual, servicio.nombre];
            }
        }
    }

    if (Array.isArray(categoria.subcategorias)) {
        for (const subcategoria of categoria.subcategorias) {
            const rutaSub = rutaDeServicio(subcategoria, nombre);
            if (rutaSub) {
                return [...rutaActual, ...rutaSub];
            }
        }
    }

    return null;
}

// Helper interno: suma recursivamente todos los servicios de la categoría y sus subcategorías
function sumarServiciosRecursivo(categoria) {
    if (!categoria) return 0;

    const propios = Array.isArray(categoria.servicios)
        ? categoria.servicios.reduce((acc, servicio) => acc + Number(servicio.precio || 0), 0)
        : 0;

    const enSubcategorias = Array.isArray(categoria.subcategorias)
        ? categoria.subcategorias.reduce((acc, sub) => acc + sumarServiciosRecursivo(sub), 0)
        : 0;

    return propios + enSubcategorias;
}

// 3. Calcula el precio del paquete aplicando el 10% de descuento solo una vez al final
function precioPaquete(categoria, descuentoPorcentaje = 10) {
    const subtotal = sumarServiciosRecursivo(categoria);
    const factorDescuento = 1 - descuentoPorcentaje / 100;
    return subtotal * factorDescuento;
}

// 4. Devuelve todos los servicios con precio entre min y max (inclusive) en cualquier nivel
function serviciosEnRango(categoria, min, max) {
    if (!categoria) return [];

    const resultados = [];

    if (Array.isArray(categoria.servicios)) {
        for (const servicio of categoria.servicios) {
            const precio = Number(servicio.precio);
            if (precio >= min && precio <= max) {
                resultados.push(servicio);
            }
        }
    }

    if (Array.isArray(categoria.subcategorias)) {
        for (const subcategoria of categoria.subcategorias) {
            resultados.push(...serviciosEnRango(subcategoria, min, max));
        }
    }

    return resultados;
}

// 5. Pruebas solicitadas: primer nivel, nivel más profundo y servicio inexistente
function ejecutarPruebas(cat) {
    const casosPrueba = [
        { etiqueta: "Primer nivel (Vacunas)", nombre: "Rabia" },
        { etiqueta: "Nivel más profundo (Especializada / Oftalmología)", nombre: "Cirugía de cataratas" },
        { etiqueta: "Inexistente", nombre: "Peluquería canina" },
    ];

    console.log("=== PRUEBAS DE BUSCAR SERVICIO Y RUTA ===");
    for (const caso of casosPrueba) {
        const servicio = buscarServicio(cat, caso.nombre);
        const ruta = rutaDeServicio(cat, caso.nombre);
        console.log(`\n[${caso.etiqueta}] -> "${caso.nombre}"`);
        console.log("  buscarServicio:", servicio);
        console.log("  rutaDeServicio:", ruta);
    }

    console.log("\n=== PRUEBA DE PAQUETE CON 10% DE DESCUENTO ===");
    const subtotalCat = sumarServiciosRecursivo(cat);
    const totalPaquete = precioPaquete(cat, 10);
    console.log(`Subtotal sin descuento: $${subtotalCat.toLocaleString("es-CO")}`);
    console.log(`Precio paquete (10% off): $${totalPaquete.toLocaleString("es-CO")}`);

    console.log("\n=== PRUEBA DE SERVICIOS EN RANGO ($50.000 a $150.000) ===");
    const enRango = serviciosEnRango(cat, 50000, 150000);
    console.log(enRango);
}

if (require.main === module) {
    ejecutarPruebas(catalogo);
}

module.exports = {
    buscarServicio,
    rutaDeServicio,
    sumarServiciosRecursivo,
    precioPaquete,
    serviciosEnRango,
    ejecutarPruebas,
};
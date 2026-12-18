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

// Suma recursivamente los servicios de la categoría y sus subcategorías.
function sumarServiciosRecursivo(categoria) {
    if (!categoria) return 0;

    const propios = Array.isArray(categoria.servicios)
        ? categoria.servicios.reduce((acumulado, servicio) => acumulado + Number(servicio.precio || 0), 0)
        : 0;

    const enSubcategorias = Array.isArray(categoria.subcategorias)
        ? categoria.subcategorias.reduce((acumulado, subcategoria) => acumulado + sumarServiciosRecursivo(subcategoria), 0)
        : 0;

    return propios + enSubcategorias;
}

// 3. Calcula el precio del paquete aplicando el 10% de descuento solo una vez al final
function precioPaquete(categoria, descuentoPorcentaje = 10) {
    const subtotal = sumarServiciosRecursivo(categoria);
    const factorDescuento = 1 - descuentoPorcentaje / 100;
    return subtotal * factorDescuento;
}

// 4. Devuelve todos los servicios con precio entre minimo y maximo (inclusive) en cualquier nivel
function serviciosEnRango(categoria, minimo, maximo) {
    if (!categoria) return [];

    const resultados = [];

    if (Array.isArray(categoria.servicios)) {
        for (const servicio of categoria.servicios) {
            const precio = Number(servicio.precio);
            if (precio >= minimo && precio <= maximo) {
                resultados.push(servicio);
            }
        }
    }

    if (Array.isArray(categoria.subcategorias)) {
        for (const subcategoria of categoria.subcategorias) {
            resultados.push(...serviciosEnRango(subcategoria, minimo, maximo));
        }
    }

    return resultados;
}

// 5. Pruebas solicitadas: primer nivel, nivel más profundo y servicio inexistente
function ejecutarPruebas(categoria) {
    const casosPrueba = [
        { etiqueta: "Primer nivel (Vacunas)", nombre: "Rabia" },
        { etiqueta: "Nivel más profundo (Especializada / Oftalmología)", nombre: "Cirugía de cataratas" },
        { etiqueta: "Inexistente", nombre: "Peluquería canina" },
    ];

    console.log("=== PRUEBAS DE BUSCAR SERVICIO Y RUTA ===");
    for (const caso of casosPrueba) {
        const servicio = buscarServicio(categoria, caso.nombre);
        const ruta = rutaDeServicio(categoria, caso.nombre);
        console.log(`\n[${caso.etiqueta}] -> "${caso.nombre}"`);
        console.log("  buscarServicio:", servicio);
        console.log("  rutaDeServicio:", ruta);
    }

    console.log("\n=== PRUEBA DE PAQUETE CON 10% DE DESCUENTO ===");
    const subtotalCatalogo = sumarServiciosRecursivo(categoria);
    const totalPaquete = precioPaquete(categoria, 10);
    console.log(`Subtotal sin descuento: $${subtotalCatalogo.toLocaleString("es-CO")}`);
    console.log(`Precio del paquete (10% de descuento): $${totalPaquete.toLocaleString("es-CO")}`);

    console.log("\n=== PRUEBA DE SERVICIOS EN RANGO ($50.000 a $150.000) ===");
    const enRango = serviciosEnRango(categoria, 50000, 150000);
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
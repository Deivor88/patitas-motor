const catalogoBase = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

function clonarCatalogo(nodo) {
    return JSON.parse(JSON.stringify(nodo));
}

function buscarSubcategoriaPorNombre(nodo, nombreBuscado) {
    if (!nodo) return null;
    if (nodo.nombre === nombreBuscado) return nodo;

    if (Array.isArray(nodo.subcategorias)) {
        for (const subcategoria of nodo.subcategorias) {
            const encontrada = buscarSubcategoriaPorNombre(subcategoria, nombreBuscado);
            if (encontrada) return encontrada;
        }
    }

    return null;
}

// 1. Cuenta todos los servicios de la categoría y de sus subcategorías a cualquier profundidad
function contarServicios(categoria) {
    if (!categoria) return 0;

    const propios = Array.isArray(categoria.servicios) ? categoria.servicios.length : 0;
    const enSubcategorias = Array.isArray(categoria.subcategorias)
        ? categoria.subcategorias.reduce((total, subcategoria) => total + contarServicios(subcategoria), 0)
        : 0;

    return propios + enSubcategorias;
}

// 2. Imprime el catálogo completo con sangría y el precio de cada servicio.
function listarCatalogo(categoria, nivel = 0) {
    if (!categoria) return;

    const sangriaCategoria = "  ".repeat(nivel);
    const sangriaServicio = "  ".repeat(nivel + 1);

    console.log(`${sangriaCategoria}[${categoria.nombre}]`);

    if (Array.isArray(categoria.servicios)) {
        for (const servicio of categoria.servicios) {
            console.log(
                `${sangriaServicio}- ${servicio.nombre}: $${Number(servicio.precio).toLocaleString("es-CO")}`
            );
        }
    }

    if (Array.isArray(categoria.subcategorias)) {
        for (const subcategoria of categoria.subcategorias) {
            listarCatalogo(subcategoria, nivel + 1);
        }
    }
}

// 3. Devuelve la cantidad de niveles de profundidad del catálogo.
function profundidad(categoria) {
    if (!categoria) return 0;

    if (!Array.isArray(categoria.subcategorias) || categoria.subcategorias.length === 0) {
        return 1;
    }

    const profundidadesSubcategorias = categoria.subcategorias.map((subcategoria) => profundidad(subcategoria));
    return 1 + Math.max(...profundidadesSubcategorias);
}

// 4. Catálogo con la nueva subcategoría "Oftalmología" dentro de "Especializada"
const catalogo = clonarCatalogo(catalogoBase);
const especializada = buscarSubcategoriaPorNombre(catalogo, "Especializada");

if (especializada) {
    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [
            { nombre: "Cirugía de cataratas", precio: 220000 },
        ],
        subcategorias: [],
    });
}

if (require.main === module) {
    const antesTotal = contarServicios(catalogoBase);
    const antesProfundidad = profundidad(catalogoBase);

    const despuesTotal = contarServicios(catalogo);
    const despuesProfundidad = profundidad(catalogo);

    console.log("=== VERIFICACIÓN ANTES DE AGREGAR OFTALMOLOGÍA ===");
    console.log(`Total de servicios: ${antesTotal} | Profundidad: ${antesProfundidad}`);

    console.log("\n=== CATÁLOGO ACTUALIZADO CON SANGRÍA Y PRECIOS ===");
    listarCatalogo(catalogo, 0);

    console.log("\n=== VERIFICACIÓN DESPUÉS DE AGREGAR OFTALMOLOGÍA ===");
    console.log(`Total de servicios: ${despuesTotal} | Profundidad: ${despuesProfundidad}`);
    console.log(
        `Actualización automática -> Servicios: ${antesTotal} -> ${despuesTotal} | Profundidad: ${antesProfundidad} -> ${despuesProfundidad}`
    );
}

module.exports = {
    catalogo,
    catalogoBase,
    contarServicios,
    listarCatalogo,
    profundidad,
};
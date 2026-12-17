const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// Cuenta los servicios de la categoría y sus subcategorías.
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

// Imprime el catálogo respetando la jerarquía.
function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);

    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(
            `${sangria}  - ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

// Calcula la cantidad de niveles del catálogo.
function profundidad(categoria) {
    if (categoria.subcategorias.length === 0) {
        return 1;
    }

    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadActual = profundidad(subcategoria);

        if (profundidadActual > mayorProfundidad) {
            mayorProfundidad = profundidadActual;
        }
    }

    return 1 + mayorProfundidad;
}

// Busca un servicio y se detiene cuando lo encuentra.
function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const resultado = buscarServicio(subcategoria, nombre);

        if (resultado !== null) {
            return resultado;
        }
    }

    return null;
}

// Devuelve la ruta completa hasta un servicio.
function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre, ...ruta];
        }
    }

    return null;
}

// Suma los precios de todos los servicios sin aplicar descuentos.
function sumarServicios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
}

// Aplica el descuento una sola vez al total.
function precioPaquete(categoria) {
    const total = sumarServicios(categoria);

    return total * 0.90;
}

// Busca servicios cuyo precio esté dentro del rango.
function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        encontrados = encontrados.concat(
            serviciosEnRango(subcategoria, min, max)
        );
    }

    return encontrados;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};
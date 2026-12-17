# Patitas — Motor clínico v0.1

Primera versión del motor de historiales clínicos de Patitas, una clínica veterinaria. El proyecto representa cada atención como un nodo y organiza las atenciones de cada mascota mediante listas enlazadas implementadas desde cero.

## Requisitos

- Node.js
- Git (para el control de versiones)

No se requieren dependencias externas.

## Estructura

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   └── reporte.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   └── correcciones.js
├── bitacora.md
└── README.md
```

## Cómo ejecutar

Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/correcciones.js
node src/reporte.js
```

## Estructuras y funcionalidades

- **Nodo:** contiene el dato de una atención y la referencia al siguiente nodo.
- **ListaEnlazada:** administra cabeza, cola y tamaño; permite agregar al inicio y al final, recorrer, buscar, insertar después de un nodo y eliminar.
- **RegistroClinico:** utiliza un `Map` para asociar cada mascota con su lista de atenciones.
- **Reporte:** muestra las atenciones, la cantidad de registros, el costo total y la última vacunación de cada mascota.

## Bitácora

En `bitacora.md` se documentan los diagramas de referencias, los casos borde y el análisis de complejidad de las operaciones.

## Estado

Versión académica v0.1: cubre los MiniRetos 1 al 4.

# Patitas — Motor clínico v0.2

Motor de historiales y recepción para la clínica veterinaria Patitas.

El proyecto implementa estructuras de datos desde cero y las integra en una simulación de la mañana de atención.

## Requisitos

- Node.js
- Git

No se requieren dependencias externas.

## Estructura

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── correcciones.js
│   ├── cola.js
│   └── editor.js
├── bitacora.md
└── README.md
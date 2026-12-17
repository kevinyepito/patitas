# Patitas - Motor clínico v1.0

Motor de gestión para la clínica veterinaria Patitas, desarrollado en JavaScript con Node.js.

El proyecto permite administrar historiales clínicos, gestionar turnos con prioridad de urgencias, corregir registros y consultar un catálogo jerárquico de servicios.

## Requisitos

- Node.js
- Git

No requiere dependencias externas.

## Organización del proyecto

```text
patitas-motor/
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   ├── dominio/
│   │   ├── RegistroClinico.js
│   │   ├── Recepcion.js
│   │   ├── Editor.js
│   │   └── catalogo.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── correcciones.js
│   ├── cola.js
│   ├── editor.js
│   ├── catalogo.js
│   ├── catalogo-avanzado.js
│   ├── recursividad.js
│   └── todo.js
├── demo.js
├── bitacora.md
└── README.md
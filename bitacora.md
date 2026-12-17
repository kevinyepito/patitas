# Bitácora — Patitas v0.1

## MiniReto 1: representación de un nodo

Cada nodo contiene el objeto de una atención (`dato`) y una referencia al siguiente nodo (`siguiente`).

### Diagrama antes de enlazar

```text
cabeza
  |
  v
[Nodo 1] -> [Nodo 2] -> [Nodo 3] -> null
  Lola        Lola        Lola
  02/02       15/03       20/05
```

Se enlazaron manualmente las tres atenciones de Lola en orden cronológico. El recorrido con `while` comienza en `cabeza` y avanza usando `actual = actual.siguiente`.

**Costo total:** $275.000.

### ¿Qué ocurre al perder un enlace?

Al asignar `nodo1.siguiente = null`, el recorrido iniciado desde `cabeza` solo imprime la primera atención. Los nodos 2 y 3 no se borran automáticamente de memoria, pero dejan de ser alcanzables siguiendo la cadena desde la cabeza. Se rompe la conexión que permitía llegar a ellos.

## MiniReto 2: inserciones en la lista

La lista mantiene tres referencias/valores: `cabeza`, `cola` y `tamanio`.

### Agregar al final

Lista vacía:

```text
cabeza = null    cola = null    tamanio = 0

Nuevo nodo:
cabeza, cola
   | 
   v
 [A] -> null
tamanio = 1
```

Lista con un nodo:

```text
cabeza        cola
  |            |
  v            v
 [A] -> null  [B] -> null

Resultado: [A] -> [B] -> null
cabeza sigue en A; cola pasa a B.
```

Lista con varios nodos:

```text
cabeza                  cola
  |                      |
  v                      v
 [A] -> [B] -> [C] -> [D] -> null
```

Se conecta la antigua cola con el nuevo nodo y luego se actualiza `cola`.

### Agregar al inicio

Lista vacía: `cabeza` y `cola` apuntan al nuevo nodo.

```text
cabeza, cola
    |
    v
   [A] -> null
```

Lista con un nodo:

```text
cabeza                 cola
  |                     |
  v                     v
 [B] -> [A] -> null
```

Lista con varios nodos:

```text
cabeza                         cola
  |                             |
  v                             v
 [C] -> [A] -> [B] -> null
```

El nuevo nodo apunta a la antigua cabeza y después `cabeza` se actualiza.

### Complejidad

| Método | Complejidad | Motivo |
|---|---|---|
| `agregarAlFinal` | O(1) | Usa directamente la referencia `cola`. |
| `agregarAlInicio` | O(1) | Actualiza unas pocas referencias. |
| `recorrer` | O(n) | Visita cada nodo una vez. |
| `aArreglo` | O(n) | Recorre y copia los datos. |
| `estaVacia` | O(1) | Consulta `tamanio`. |
| `obtenerTamanio` | O(1) | Devuelve el contador. |

Las pruebas comprueban lista vacía, primer elemento, inserción al final con uno y varios nodos, e inserción al inicio con uno y varios nodos.

## MiniReto 3: búsqueda, inserción intermedia y eliminación

### Eliminar la cabeza

Antes:

```text
cabeza
  |
  v
 [A] -> [B] -> [C] -> null
```

Después:

```text
cabeza
  |
  v
 [B] -> [C] -> null
```

Se mueve `cabeza` al siguiente nodo.

### Eliminar un nodo intermedio

Antes:

```text
 [A] -> [B] -> [C] -> null
          ^
       eliminar
```

Después:

```text
 [A] --------> [C] -> null
```

El nodo anterior pasa a apuntar al siguiente del nodo eliminado.

### Eliminar la cola

Antes:

```text
                 cola
                  |
                  v
 [A] -> [B] -> [C] -> null
```

Después:

```text
          cola
           |
           v
 [A] -> [B] -> null
```

Se actualiza la cola al nodo anterior y su `siguiente` queda en `null`.

### Complejidad

| Método | Complejidad | Motivo |
|---|---|---|
| `buscar` | O(n) | En el peor caso revisa todos los nodos. |
| `insertarDespuesDe` | O(n) | Primero busca el nodo que cumple la condición; enlazar el nuevo nodo es O(1). |
| `eliminar` | O(n) | Debe localizar el nodo y conservar su anterior. |

Eliminar la cola de una lista simplemente enlazada requiere recorrerla porque cada nodo solo conoce al siguiente. La cola no tiene una referencia directa a su nodo anterior. Por eso se busca el nodo que precede a la cola para convertirlo en la nueva cola.

Se probaron: eliminación en lista vacía, eliminación del único nodo, eliminación de cabeza, cola, nodo intermedio, dato inexistente e inserción después de la cola.

## MiniReto 4: registro clínico

`RegistroClinico` usa un `Map` para relacionar el nombre de cada mascota con su propia `ListaEnlazada`. Las atenciones se agregan al final, conservando el orden en que fueron cargadas.

### Resultados esperados

| Mascota | Atenciones | Costo total |
|---|---:|---:|
| Lola | 3 | $275.000 |
| Toby | 3 | $265.000 |
| Mía | 2 | $280.000 |

La última vacunación se consulta mediante `buscar`, sin acceder por índices.

### Lista enlazada frente a arreglo

| Operación | Lista enlazada | Arreglo |
|---|---:|---:|
| Agregar al final | O(1), con referencia a cola | O(1) amortizado |
| Agregar al inicio | O(1) | O(n), desplaza elementos |
| Acceder a la posición k | O(n) | O(1) |
| Buscar por condición | O(n) | O(n) |
| Eliminar el primer elemento | O(1) | O(n), desplaza elementos |

**Nota:** las complejidades del arreglo consideran un arreglo dinámico típico de JavaScript. Agregar al final es O(1) amortizado, aunque una expansión interna puede requerir O(n).

## Registro de commits

| MiniReto | Mensaje sugerido |
|---|---|
| 1 | `feat: crear nodo y enlazar atenciones clínicas` |
| 2 | `feat: implementar lista enlazada con inserciones` |
| 3 | `feat: agregar búsqueda inserción y eliminación` |
| 4 | `feat: integrar registro clínico y reporte v0.1` |


---

# Bitácora: documentación de los MiniRetos 5 al 8

Abre tu archivo `bitacora.md`, conserva todo lo que ya escribiste de los MiniRetos 1 al 4 y agrega al final estas secciones.

### MiniReto 5: cola FIFO

```markdown
## MiniReto 5: cola FIFO

La cola utiliza nodos y dos referencias: frente y final.

Después de encolar a Lola, Toby y Mía:

frente                         final
  |                              |
  v                              v
[Lola] -> [Toby] -> [Mía] -> null

Después de desencolar una vez:

frente                final
  |                     |
  v                     v
[Toby] -> [Mía] -> null

Desencolar devuelve a Lola. Si la cola queda vacía, frente y final vuelven a null.

### Complejidades

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado con push |
| Desencolar | O(1) | O(n) con shift |
| Ver frente | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |
| Consultar si está vacía | O(1) | O(1) |

Se compararon ambas implementaciones con 100.000 turnos usando console.time.

La cola enlazada realiza el desencolado cambiando la referencia frente. En cambio, shift() debe desplazar los elementos restantes del arreglo, por eso su operación es O(n).

Los tiempos exactos dependen del equipo y de la ejecución de Node.js.

## MiniReto 6: recepción con prioridad

Se utilizan dos colas FIFO: una para urgencias y otra para consultas generales.

La recepción siempre atiende primero las urgencias, respetando el orden de llegada dentro de cada tipo.

### Cálculo manual

Cada atención dura 20 minutos y solo se atienden mascotas que ya llegaron.

| Orden | Mascota | Tipo | Llegada | Inicio | Espera |
|---|---|---|---|---|---|
| 1 | Toby | General | 08:00 | 08:00 | 0 min |
| 2 | Luna | Urgencia | 08:10 | 08:20 | 10 min |
| 3 | Kira | Urgencia | 08:25 | 08:40 | 15 min |
| 4 | Rocky | Urgencia | 09:00 | 09:00 | 0 min |
| 5 | Max | General | 08:05 | 09:20 | 75 min |
| 6 | Simón | General | 08:20 | 09:40 | 80 min |
| 7 | Nala | General | 08:40 | 10:00 | 80 min |

Promedio de urgencias:

(10 + 15 + 0) / 3 = 8,33 minutos.

Promedio de generales:

(0 + 75 + 80 + 80) / 4 = 58,75 minutos.

## MiniReto 7: pila y editor

La pila se implementó con un arreglo utilizando push() y pop(), porque ambas operaciones trabajan sobre el último elemento.

### Complejidades

| Operación | Complejidad |
|---|---|
| apilar | O(1) amortizado |
| desapilar | O(1) |
| verTope | O(1) |
| estaVacia | O(1) |
| tamanio | O(1) |

### Traza de deshacer y rehacer

Las pilas se muestran desde la base hasta el tope.

| Paso | Acción | Historial | Deshacer | Rehacer |
|---|---|---|---|---|
| 1 | Agregar A | A | Agregar A | Vacía |
| 2 | Agregar B | A, B | Agregar A, Agregar B | Vacía |
| 3 | Eliminar A | B | Agregar A, Agregar B, Eliminar A | Vacía |
| 4 | Deshacer | A, B | Agregar A, Agregar B | Eliminar A |
| 5 | Deshacer | A | Agregar A | Eliminar A, Agregar B |
| 6 | Rehacer | A, B | Agregar A, Agregar B | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar A, Agregar B, Agregar C | Vacía |
| 8 | Rehacer | A, B, C | Agregar A, Agregar B, Agregar C | Vacía |

Al realizar una acción nueva después de deshacer, se limpia la pila de rehacer. Por eso el último rehacer no produce cambios.

## MiniReto 8: integración del motor v0.2

Se integraron las colas, las pilas, las listas enlazadas, el registro clínico y el editor.

Se simuló un error al registrar la atención de Luna en el historial de Toby. El editor deshizo esa acción y luego guardó la atención en el historial correcto.

También se comprobó que llamar al siguiente turno con la sala vacía devuelve null sin producir errores.

### Tabla de estructuras

| Estructura | Principio | Uso en Patitas | Complejidad principal |
|---|---|---|---|
| Nodo | Enlace secuencial | Conectar atenciones | Acceder al siguiente O(1) |
| ListaEnlazada | Secuencial | Historial clínico | Agregar al inicio/final O(1); buscar O(n) |
| RegistroClinico | Asociación por Map | Relacionar mascotas e historiales | Consulta promedio O(1) |
| Cola | FIFO | Turnos de recepción | Encolar y desencolar O(1) |
| Recepcion | FIFO con prioridad | Atender urgencias primero | Registrar y llamar O(1) |
| Pila | LIFO | Guardar acciones | Apilar y desapilar O(1) amortizado |
| Editor | Acciones reversibles | Deshacer y rehacer registros | O(n) en el peor caso por búsqueda en listas |

La simulación terminó con las siete atenciones registradas en los historiales correctos.

## MiniReto 11: recursividad en listas enlazadas

Se implementaron versiones recursivas de tamaño, costo total y búsqueda, además de impresión inversa.

### Diseño de las funciones

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| tamanioRecursivo | nodo null: 0 | siguiente nodo | 1 + resultado |
| costoTotalRecursivo | nodo null: 0 | siguiente nodo | costo + resultado |
| buscarRecursivo | nodo null: null | siguiente nodo | devuelve el primer resultado |
| imprimirAlReves | nodo null: retornar | siguiente nodo | imprime al regresar |

### Complejidades

| Operación | Iterativa tiempo | Iterativa memoria | Recursiva tiempo | Recursiva memoria |
|---|---|---|---|---|
| Contar nodos | O(n) | O(1) | O(n) | O(n) |
| Sumar costos | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) si usa estructura auxiliar | O(n) | O(n) |

La versión recursiva utiliza la pila de llamadas para recordar las operaciones pendientes. En imprimirAlReves, la impresión sucede después de regresar de la llamada recursiva, por eso los datos aparecen desde el último nodo hasta el primero.

### Prueba de 100.000 nodos

La versión iterativa pudo contar los 100.000 nodos. La versión recursiva produjo un RangeError: Maximum call stack size exceeded.

Esto ocurre porque cada llamada recursiva ocupa espacio en la pila de llamadas. Su memoria es O(n), y JavaScript tiene un límite de profundidad de llamadas.

### Decisión para el motor

- Contar nodos: conservar la versión iterativa, porque evita desbordamientos.
- Sumar costos: conservar la versión iterativa por su menor consumo de memoria.
- Buscar: conservar la versión iterativa para listas grandes.
- Imprimir al revés: mantener la versión recursiva como ejercicio de recursividad, teniendo en cuenta su límite de profundidad.

## Resumen de los 12 MiniRetos

| MiniReto | Construcción | Decisión técnica |
|---|---|---|
| 1 | Nodo | Unidad básica para conectar datos. |
| 2 | Lista enlazada | Permite agregar atenciones al inicio y al final. |
| 3 | Búsqueda y eliminación | Permite corregir historiales. |
| 4 | Registro clínico | Relaciona mascotas con sus historiales. |
| 5 | Cola FIFO | Atiende turnos en orden de llegada. |
| 6 | Recepción prioritaria | Separa urgencias y consultas generales. |
| 7 | Pila y editor | Permite deshacer y rehacer acciones. |
| 8 | Integración v0.2 | Conecta recepción, editor e historiales. |
| 9 | Catálogo recursivo | Recorre categorías de profundidad variable. |
| 10 | Búsqueda y facturación | Encuentra servicios, rutas y paquetes. |
| 11 | Recursividad en listas | Compara versiones iterativas y recursivas. |
| 12 | Integración v1.0 | Reúne las estructuras en una demostración final. |

## Decisiones finales

Se utilizaron listas enlazadas para los historiales porque permiten agregar elementos al final en O(1).

Se utilizaron colas para la recepción porque respetan el orden FIFO. Dos colas independientes permiten dar prioridad a las urgencias.

Se utilizaron pilas para deshacer y rehacer porque siguen el principio LIFO.

Se utilizó recursividad para recorrer el catálogo porque sus categorías pueden tener diferentes niveles de profundidad.

En las operaciones sobre listas grandes se conservaron las versiones iterativas cuando ofrecen menor consumo de memoria y evitan desbordamientos de la pila de llamadas.

## Resultado final

Patitas v1.0 integra las estructuras de datos desarrolladas durante los 12 MiniRetos.

El motor permite gestionar historiales, organizar la recepción, priorizar urgencias, corregir registros y consultar servicios mediante un catálogo jerárquico.

La demostración principal se ejecuta con:

node demo.js

Las pruebas generales se ejecutan con:

node pruebas/todo.js
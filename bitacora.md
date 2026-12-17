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

# Bitácora — Patitas Motor

## 2. Diagrama de nodos y flechas
```text
cabeza
  │
  ▼
[nodo1: 02/02 vacunación $85.000] ──► [nodo2: 15/03 control de peso $40.000] ──► [nodo3: 20/05 limpieza dental $150.000] ──► null 
```

## lo que ocurre

* El primer ciclo ```while (actual!== null)``` solo imprime la primera atención

* El programa no lanza error por que encontrar un ```null``` es la condicion normal de parada del ciclo

---

## Lista Enlazada (`cabeza`, `cola` y `tamanio`)

### Dibujos de los 6 casos (qué referencias cambian)

---

## Lista Enlazada (`cabeza`, `cola` y `tamanio`)

### Dibujos previos (qué referencias cambian)

1. **Agregar al final en lista vacía** (`cabeza = null`, `cola = null`, `tamanio = 0` → `cabeza = A`, `cola = A`, `tamanio = 1`)
   `cabeza -> [A] <- cola`, `A.siguiente = null`

2. **Agregar al inicio en lista vacía** (`cabeza = null`, `cola = null`, `tamanio = 0` → `cabeza = A`, `cola = A`, `tamanio = 1`)
   `cabeza -> [A] <- cola`, `A.siguiente = null`

3. **Agregar al final con 1 nodo** (`cabeza = A`, `cola = A`, `tamanio = 1` → `cabeza = A`, `cola = B`, `tamanio = 2`)
   `cabeza -> [A] -> [B] <- cola`, `B.siguiente = null`

4. **Agregar al inicio con 1 nodo** (`cabeza = A`, `cola = A`, `tamanio = 1` → `cabeza = B`, `cola = A`, `tamanio = 2`)
   `cabeza -> [B] -> [A] <- cola`, `A.siguiente = null`

5. **Agregar al final con varios nodos** (`cabeza = A`, `cola = B`, `tamanio = 2` → `cabeza = A`, `cola = C`, `tamanio = 3`)
   `cabeza -> [A] -> [B] -> [C] <- cola`, `C.siguiente = null`

6. **Agregar al inicio con varios nodos** (`cabeza = A`, `cola = B`, `tamanio = 2` → `cabeza = C`, `cola = B`, `tamanio = 3`)
   `cabeza -> [C] -> [A] -> [B] <- cola`, `B.siguiente = null`

### Complejidad de cada método

| Método | Complejidad | Motivo |
| :--- | :---: | :--- |
| `agregarAlFinal(dato)` | O(1) | Usa `this.cola` directo, sin recorrer. |
| `agregarAlInicio(dato)` | O(1) | Usa `this.cabeza` directo, sin recorrer. |
| `recorrer(callback)` | O(n) | Visita cada nodo una vez desde `cabeza`. |
| `aArreglo()` | O(n) | Recorre toda la lista para armar el arreglo. |
| `estaVacia()` | O(1) | Revisa si `this.tamanio === 0`. |
| `obtenerTamanio()` | O(1) | Retorna `this.tamanio`. |


---

## Eliminación, búsqueda e inserción después de un nodo

### Dibujos de los 3 casos para eliminar
1. **Eliminar la cabeza**
   `cabeza -> [A] -> [B] -> [C]`  ==>  `cabeza -> [B] -> [C]`
   (Si solo había un nodo, `cabeza` y `cola` quedan en `null`.)

2. **Eliminar un nodo del medio**
   `cabeza -> [A] -> [B] -> [C]`  ==>  `cabeza -> [A] -> [C]`
   (El nodo `anterior` apunta directo al que iba después de `actual`.)

3. **Eliminar la cola**
   `cabeza -> [A] -> [B] -> [C] <- cola`  ==>  `cabeza -> [A] -> [B] <- cola`
   (El nodo anterior pasa a tener `siguiente = null` y se vuelve la nueva `cola`.)

### Complejidad de las operaciones nuevas
| Método | Complejidad | Por qué (sencillo) |
| :--- | :---: | :--- |
| `buscar(condicion)` | O(n) | Revisa nodo por nodo hasta encontrar el primero que cumpla. |
| `insertarDespuesDe(condicion, dato)` | O(n) | Primero busca el nodo; pegar el nuevo nodo toma un paso. |
| `eliminar(condicion)` | O(n) | Avanza con `anterior` y `actual` hasta dar con el nodo a quitar. |

### ¿Por qué eliminar la cola requiere recorrer la lista?
Porque en una lista simplemente enlazada cada nodo solo sabe cuál es el `siguiente`, no cuál es el `anterior`. Si borras la cola, necesitas dejar al nodo de atrás con `siguiente = null` y mover `cola` ahí; como no puedes ir hacia atrás desde `cola`, tienes que empezar desde `cabeza`.


---

## Comparación: ListaEnlazada vs Arreglo

| Operación | ListaEnlazada | Arreglo | ¿Por qué? (sencillo) |
| :--- | :---: | :---: | :--- |
| Agregar al final | O(1) | O(1) | La lista usa `cola` directo; el arreglo agrega al final (`push`). |
| Agregar al inicio | O(1) | O(n) | La lista solo mueve `cabeza`; el arreglo tiene que correr todos los elementos. |
| Acceder a la atención número k | O(n) | O(1) | En la lista toca avanzar nodo por nodo; el arreglo salta directo por índice. |
| Buscar | O(n) | O(n) | En ambas toca revisar elemento por elemento hasta encontrarlo. |
| Eliminar la primera | O(1) | O(n) | La lista solo mueve `cabeza` al siguiente; el arreglo debe correr todo a la izquierda. |


---

## Cola (FIFO) con nodos

### Dibujo de la cola (Lola, Toby y Mía)

**Después de encolar a Lola, Toby y Mía:**
```text
frente                                         final
  │                                              │
  ▼                                              ▼
[Lola] ──────────────► [Toby] ──────────────► [Mía] ──► null
 
``` 

### Complejidad: `Cola` (nodos) vs Arreglo (`push` / `shift`)

| Operación | `Cola` (nodos) | Arreglo (`push` / `shift`) | ¿Por qué? (explicación sencilla) |
| :--- | :---: | :---: | :--- |
| Encolar | `O(1)` | `O(1)` | La cola usa `final` directo; el arreglo agrega al final con `push`. |
| Desencolar | `O(1)` | `O(n)` | La cola solo mueve `frente`; el arreglo tiene que correr todos los demás elementos hacia la izquierda en cada `shift()`. |
| Ver frente | `O(1)` | `O(1)` | Ambos miran el primer elemento directamente. |
| Saber si está vacía | `O(1)` | `O(1)` | Solo revisan si la cantidad o `length` es `0`. |
| Tamaño | `O(1)` | `O(1)` | Leen directamente la propiedad (`cantidad` o `length`). |

### ¿Por qué hay tanta diferencia en 100.000 turnos?
Con `Cola`, desencolar siempre cuesta 1 paso (`frente = frente.siguiente`), así que 100.000 turnos se resuelven muy rápido (`O(n)` en total). Con el arreglo, cada `shift()` quita el primero y obliga a mover todos los elementos restantes una posición a la izquierda; al hacerlo 100.000 veces se convierte en `O(n²)`, por eso tarda muchísimo más.




---

## Simulación de recepción con prioridad (Urgencias vs Generales)

### Cálculo manual (cada atención dura 20 minutos)

| Orden | Mascota | Tipo | Llegada | Inicio atención | Fin | Espera (min) |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Toby | General | 8:00 | 8:00 | 8:20 | 0 |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 8:40 | 10 |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 9:00 | 15 |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 9:20 | 0 |
| 5 | Max | General | 8:05 | 9:20 | 9:40 | 75 |
| 6 | Simón | General | 8:20 | 9:40 | 10:00 | 80 |
| 7 | Nala | General | 8:40 | 10:00 | 10:20 | 80 |

**Promedios esperados:**
- Urgencias: `(10 + 15 + 0) / 3 = 8.33 min`
- Generales: `(0 + 75 + 80 + 80) / 4 = 58.75 min`

### Comparación con el programa
- Coincide exactamente con la salida de `node src/simulacion.js`: ninguna mascota se atiende antes de llegar, todas las urgencias que ya llegaron pasan antes que las generales y se respeta el orden FIFO dentro de cada cola.

## Pila (LIFO) y Editor con deshacer / rehacer

### ¿Por qué construimos `Pila` con nodos?
Se construyó `Pila` con `Nodo` para reutilizar la misma clase del proyecto y asegurar que `apilar`, `desapilar`, `verTope`, `estaVacia` y `tamanio` sean siempre `O(1)` moviendo solo la referencia `this.tope`.

### Traza de los 8 pasos

| Paso | Acción | Historial de Lola | `pilaDeshacer` (fondo → tope) | `pilaRehacer` (fondo → tope) |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `agregar A` | `[A]` | `[+A]` | `[]` |
| 2 | `agregar B` | `[A, B]` | `[+A, +B]` | `[]` |
| 3 | `eliminar A` | `[B]` | `[+A, +B, -A]` | `[]` |
| 4 | `deshacer` | `[B, A]` | `[+A, +B]` | `[-A]` |
| 5 | `deshacer` | `[A]` | `[+A]` | `[-A, +B]` |
| 6 | `rehacer` | `[A, B]` | `[+A, +B]` | `[-A]` |
| 7 | `agregar C` | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(se vacía)* |
| 8 | `rehacer` | `[A, B, C]` | `[+A, +B, +C]` | `[]` *(no hace nada)* |



---

## Resumen de estructuras del motor (v0.2)

| Estructura | Principio | Uso en Patitas Motor | Operaciones principales y complejidad |
| :--- | :---: | :--- | :--- |
| `ListaEnlazada` | Secuencial | Guardar el historial clínico de cada mascota. | `agregarAlFinal` `O(1)`, `agregarAlInicio` `O(1)`, `buscar` `O(n)`, `insertarDespuesDe` `O(n)`, `eliminar` `O(n)`, `recorrer` `O(n)`. |
| `Cola` | FIFO | Gestionar las filas de espera en recepción (urgencias y generales). | `encolar` `O(1)`, `desencolar` `O(1)`, `verFrente` `O(1)`, `estaVacia` `O(1)`, `tamanio` `O(1)`. |
| `Pila` | LIFO | Soportar deshacer y rehacer en `Editor` sobre los historiales. | `apilar` `O(1)`, `desapilar` `O(1)`, `verTope` `O(1)`, `estaVacia` `O(1)`, `tamanio` `O(1)`. |



## Recursividad sobre el catálogo de servicios

### Diseño de las 3 funciones recursivas

1. **`contarServicios(categoria)`**
   - **Caso base (implícito):** cuando `categoria.subcategorias` está vacío (`[]`), el ciclo `for...of` no entra y solo devuelve `categoria.servicios.length`.
   - **Reducción:** llamar a `contarServicios(sub)` por cada subcategoría.
   - **Combinación:** sumar los servicios propios de la categoría más lo que devuelva cada llamada recursiva.

2. **`listarCatalogo(categoria, nivel = 0)`**
   - **Caso base (implícito):** cuando `categoria.subcategorias` está vacío, solo imprime el nombre de la categoría y sus servicios, y termina.
   - **Reducción:** llamar a `listarCatalogo(sub, nivel + 1)` por cada subcategoría.
   - **Combinación:** la sangría (`"  ".repeat(nivel)`) acumula la jerarquía visualmente en consola al bajar de nivel.

3. **`profundidad(categoria)`**
   - **Caso base (implícito):** cuando no hay subcategorías, la profundidad máxima de los hijos queda en `0` y devuelve `1` (el nivel actual).
   - **Reducción:** llamar a `profundidad(sub)` por cada subcategoría.
   - **Combinación:** quedarse con el mayor valor devuelto por los hijos y sumarle `1` (`1 + maxSub`).

### Traza de la pila de llamadas: `contarServicios(Cirugías)`

```text
1. Entra contarServicios("Cirugías")          -> total = 0 (no tiene servicios propios)
   2. Entra contarServicios("Esterilización") -> total = 2 (Gata, Perra), sin subcategorías
   2. Sale  contarServicios("Esterilización") -> devuelve 2
   -> "Cirugías" suma: total = 0 + 2 = 2

   3. Entra contarServicios("Limpieza dental")-> total = 1 (Con anestesia), sin subcategorías
   3. Sale  contarServicios("Limpieza dental")-> devuelve 1
   -> "Cirugías" suma: total = 2 + 1 = 3
1. Sale  contarServicios("Cirugías")          -> devuelve 3

```
---

## Búsquedas recursivas y paquetes con descuento

### El error común: aplicar el descuento en cada llamada recursiva
Si aplicamos el `10%` de descuento (`* 0.9`) dentro de la misma función recursiva en vez de separarlo al final, las subcategorías más profundas reciben el descuento **varias veces**.

Con la categoría **Cirugías** (Esterilización: Gata `$280.000` + Perra `$350.000` = `$630.000`; Limpieza dental: `$150.000`):

- **Correcto (descuento una sola vez al final):**
  - Suma total: `$630.000 + $150.000 = $780.000`
  - Con 10% de descuento: `$780.000 * 0.9 = $702.000`

- **Incorrecto (descuento en cada llamada):**
  - En `Esterilización`: `$630.000 * 0.9 = $567.000`
  - En `Limpieza dental`: `$150.000 * 0.9 = $135.000`
  - Al volver a `Cirugías` se vuelve a multiplicar por `0.9`:
    `($567.000 + $135.000) * 0.9 = $702.000 * 0.9 = $631.800`

Esto es incorrecto porque el descuento se aplicó dos veces (un 19% real en vez de 10%), cobrando `$70.200` menos de lo debido. Por eso se separa `sumarPrecios(categoria)` (recursiva) de `precioPaquete(categoria)` (solo aplica `* 0.9` una vez).


---

## Recursividad en `ListaEnlazada` vs versión iterativa

### ¿Por qué `imprimirAlReves()` no necesita arreglos ni pilas?
Porque primero llama a `imprimir(nodo.siguiente)` y deja el `console.log` **después** de la llamada recursiva. Node.js va apilando cada llamada en la pila de llamadas (*call stack*) hasta llegar a `null`. Cuando empieza a devolverse, las llamadas salen en orden LIFO (la última en entrar es la primera en salir), así que se imprime primero el último nodo y al final la cabeza.

### ¿Qué pasó con 100.000 nodos?
Al ejecutar `tamanioRecursivo()` sobre una lista de 100.000 atenciones ocurrió:
`RangeError: Maximum call stack size exceeded`

Esto pasa porque cada llamada recursiva ocupa espacio en la pila de llamadas (`O(n)` en memoria). Con 100.000 nodos pendientes de resolverse al mismo tiempo, la pila se desborda. En cambio, la versión iterativa solo lee `this.tamanio` (`O(1)`).

### Tabla comparativa: tiempo y memoria

| Operación | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| :--- | :---: | :---: | :---: | :---: |
| Tamaño | `O(1)` | `O(1)` | `O(n)` | `O(n)` |
| Costo total | `O(n)` | `O(1)` | `O(n)` | `O(n)` |
| Buscar | `O(n)` | `O(1)` | `O(n)` | `O(n)` |
| Imprimir al revés | `O(n)` *(con arreglo/pila)* | `O(n)` | `O(n)` | `O(n)` |

### Decisión final para el motor
- **Tamaño:** dejamos la versión **iterativa** (`obtenerTamanio()`), porque es `O(1)` en tiempo y memoria.
- **Costo total:** dejamos la versión **iterativa**, porque usa `O(1)` en memoria y no corre riesgo de desbordar la pila en historiales largos.
- **Buscar:** dejamos la versión **iterativa** (`buscar(condicion)`), por la misma razón: no arriesga un `RangeError` si la lista crece mucho.
- **Imprimir al revés:** puede quedar `imprimirAlReves()` para historiales cortos por ser muy limpia y corta; si en algún momento una mascota tuviera miles de registros, habría que pasarla a una versión iterativa con `Pila`.


### 5. `bitacora.md` (resumen final de los 12 MiniRetos)
Pega al final de `bitacora.md`:

```markdown
---

## Cierre v1.0 — Resumen de los 12 MiniRetos

| MiniReto | Qué se construyó | Estructura elegida y por qué |
| :---: | :--- | :--- |
| 1 | Nodos enlazados manualmente y recorrido inicial. | `Nodo`: base para enlazar atenciones sin arreglos. |
| 2 | `ListaEnlazada` con `cabeza`, `cola` y `tamanio`. | `ListaEnlazada`: agregar al inicio o final en `O(1)`. |
| 3 | `buscar`, `insertarDespuesDe` y `eliminar` con casos borde. | `ListaEnlazada`: corrige historiales sin romper enlaces. |
| 4 | `RegistroClinico` y `reporte.js` (v0.1). | `Map` + `ListaEnlazada`: un historial por mascota. |
| 5 | `Cola` FIFO y prueba con 100.000 turnos. | `Cola` con nodos: desencolar en `O(1)` vs `shift()` en `O(n)`. |
| 6 | `Recepcion` con prioridad y simulación. | Dos `Cola`: urgencias primero respetando orden de llegada. |
| 7 | `Pila` LIFO y `Editor` con deshacer/rehacer. | Dos `Pila`: revertir y reaplicar la última acción en `O(1)`. |
| 8 | Integración completa v0.2 (`simulacion.js`). | `Cola` + `Pila` + `ListaEnlazada`: flujo real de la clínica. |
| 9 | Catálogo jerárquico: contar, listar y profundidad. | Recursividad: recorre niveles variables sin ciclos fijos. |
| 10 | `buscarServicio`, `rutaDeServicio`, `precioPaquete` y rango. | Recursividad con retorno temprano y descuento separado. |
| 11 | Métodos recursivos en `ListaEnlazada` vs iterativos. | Iterativo como oficial por memoria `O(1)`. |
| 12 | `demo.js`, `pruebas/todo.js`, reorganización
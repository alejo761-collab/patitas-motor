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
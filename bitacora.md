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
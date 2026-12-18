# Patitas Motor (v0.2)

Motor de gestión clínica veterinaria en **Node.js** que integra **Listas Enlazadas**, **Colas (FIFO)** y **Pilas (LIFO)** implementadas desde cero.

## Funcionalidades
- **Historiales clínicos (`ListaEnlazada` + `RegistroClinico`):** registro de atenciones en `O(1)`, búsqueda, inserción intermedia y eliminación sin romper enlaces.
- **Recepción con prioridad (`Cola` + `Recepcion`):** atención primero a urgencias y luego a consultas generales respetando el orden de llegada.
- **Deshacer y rehacer (`Pila` + `Editor`):** reversión y reaplicación de cambios sobre los historiales clínicos.
- **Simulación completa (`src/simulacion.js`):** simula una mañana de atención, corrige un error con `deshacer()`, valida sala vacía y muestra los historiales actualizados.

## Estructura del proyecto

```text
patitas-motor/
├── pruebas/
│   ├── cola.js              # Pruebas de Cola FIFO y comparativa de 100.000 turnos
│   ├── editor.js            # Pruebas de Pila y secuencia de 8 pasos de deshacer/rehacer
│   ├── lista.js             # Pruebas de agregar al inicio/final en los 6 casos
│   ├── nodos.js             # Enlace manual y recorrido inicial con while
│   └── operaciones.js       # Pruebas de buscar, insertarDespuesDe y eliminar
├── src/
│   ├── Cola.js              # Cola FIFO con nodos (frente, final)
│   ├── Editor.js            # Deshacer/rehacer con dos pilas sobre RegistroClinico
│   ├── listaEnlazada.js     # Lista simplemente enlazada con cabeza, cola y tamanio
│   ├── Nodo.js              # Unidad básica (dato y siguiente)
│   ├── Pila.js              # Pila LIFO con nodos (tope)
│   ├── Recepcion.js         # Dos colas: urgencias y generales
│   ├── RegistroClinico.js   # Map con una ListaEnlazada por mascota
│   ├── reporte.js           # Reporte clínico de Lola, Toby y Mía (v0.1)
│   └── simulacion.js        # Simulación integral de la mañana del sábado (v0.2)
├── bitacora.md              # Diagramas, trazas y tablas de complejidad
└── README.md                # Documentación del proyecto
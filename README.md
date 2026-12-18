# Patitas Motor (v0.1)

Motor de gestión de historiales clínicos veterinarios construido en **Node.js** a partir de una **lista simplemente enlazada** implementada desde cero, sin depender de arreglos para enlazar o recorrer las atenciones.

## Objetivo

Permitir que la clínica veterinaria Patitas registre nuevas atenciones al final en tiempo constante (`O(1)`), digitalice atenciones antiguas al inicio (`O(1)`), busque registros específicos (como la última vacunación), inserte o elimine nodos sin romper la cadena y genere reportes por mascota.

## Estructura del proyecto

## Estructura del proyecto

```text
patitas-motor/
├── pruebas/
│   ├── lista.js             # Pruebas de agregar al inicio/final en los 6 casos
│   ├── nodos.js             # Enlace manual y recorrido inicial con while
│   └── operaciones.js       # Pruebas de buscar, insertarDespuesDe y eliminar (casos borde)
├── src/
│   ├── listaEnlazada.js     # Lista simplemente enlazada con cabeza, cola y tamanio
│   ├── Nodo.js              # Unidad básica: guarda el dato (atención) y el enlace siguiente
│   ├── RegistroClinico.js   # Agrupa una ListaEnlazada por mascota usando un Map
│   └── reporte.js           # Carga los datos de Lola, Toby y Mía y muestra el reporte
├── bitacora.md              # Diagramas de nodos, casos borde y análisis de complejidad
└── README.md                # Documentación general del proyecto
```

##  Requisitos

* **Node.js instalado**

* **Git(opcional para controlar versiones)**

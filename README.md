# Patitas Motor

Proyecto de Algoritmia — Semana 2 de RIWI.

Motor de gestión veterinaria construido en JavaScript mediante estructuras de datos y algoritmos.

## Día 1 — Historiales clínicos

### MiniReto 1 — Nodos

- Implementación de la clase `Nodo`.
- Conexión manual de tres atenciones veterinarias.
- Recorrido mediante un ciclo `while`.
- Cálculo del costo total.
- Pruebas de desconexión y restauración de enlaces.

### Ejecutar las pruebas

```bash
node pruebas/nodos.js
```

### Complejidad

| Operación | Temporal | Espacial auxiliar |
|---|---|---|
| Crear un nodo | O(1) | O(1) |
| Conectar nodos | O(1) | O(1) |
| Recorrer la cadena | O(n) | O(1) |

### Enlaces

cabeza → [Vacunación] → [Control de peso] → [Limpieza dental] → null

Enlace de la cabeza cortado (vacunacion.siguiente = null):

cabeza → [Vacunación] → null        [Control de peso] → [Limpieza dental]

Razón: la lista solo se recorre siguiendo `siguiente` desde la cabeza. Si se corta ese
enlace, los otros nodos siguen existiendo pero ya no se pueden alcanzar.

### MiniReto 2

Seis combinaciones probadas en pruebas/lista.js: insertar al inicio y al final con la
lista vacía, con un nodo y con varios. En todas se revisa el orden, la cabeza, la cola
y el tamaño.
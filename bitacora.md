# Bitácora de desarrollo

## Semana 2 — Día 1

### MiniReto 1: Conectar tres nodos a mano

**Conceptos aprendidos**

- Nodos y referencias entre objetos.
- Uso de `null` para representar el final de una cadena.
- Recorrido sin índices mediante la propiedad `siguiente`.
- Diferencia entre modificar una referencia y modificar un enlace.
- Complejidad temporal y espacial auxiliar.

**Resultados esperados de las pruebas**

| Prueba | Nodos recorridos | Costo total |
|---|---:|---:|
| Cadena completa | 3 | $275.000 |
| Cadena interrumpida | 2 | $125.000 |
| Cadena restaurada | 3 | $275.000 |

**Conclusión**

Una cadena de nodos permite recorrer información siguiendo referencias. Modificar la propiedad `siguiente` cambia la conexión entre los nodos, mientras que reasignar la variable `actual` permite recorrerlos sin modificar la estructura original.
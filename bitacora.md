# Bitácora de desarrollo

## Cómo ejecutar

Solo requiere Node.js, sin dependencias.

```bash
node demo.js              # demostración con cinco secciones numeradas
node pruebas/todo.js      # un caso normal y uno borde por estructura
node src/reporte.js       # historiales de Lola, Toby y Mía
node src/simulacion.js    # simulación de recepción
```

## Estructura del proyecto

```
patitas-motor/
├── demo.js
├── src/
│   ├── estructuras/   Nodo, ListaEnlazada, Cola, Pila
│   ├── dominio/       RegistroClinico, Recepcion, Editor, catalogo
│   ├── reporte.js, simulacion.js, medirCola.js, medirRecursion.js
├── pruebas/
├── README.md
└── bitacora.md
```

## Estructuras: principio, uso y complejidades

| Estructura | Principio | Uso | Operaciones y complejidad |
|---|---|---|---|
| `ListaEnlazada` | Secuencial | Historial de cada mascota | agregar inicio/final O(1); buscar O(n); eliminar cabeza O(1), cola/medio O(n) |
| `Cola` | FIFO | Turnos de urgencias y generales | encolar O(1); desencolar O(1) |
| `Pila` | LIFO | Deshacer y rehacer | apilar O(1); desapilar O(1) |
| Categorías (recursión) | Jerárquico | Catálogo de servicios | contar, buscar, sumar: O(n) en nodos y servicios |

## Qué aportó cada MiniReto y por qué esa estructura

| # | Aporte | Estructura y por qué |
|---:|---|---|
| 1 | Enlaces y recorrido con `while` | `Nodo`: base de todo |
| 2 | Insertar al inicio y final en O(1) | Lista con cabeza y cola |
| 3 | Insertar y eliminar sin perder el resto | Lista simple: quitar la cola exige recorrer |
| 4 | Un historial por mascota | `Map` + lista: acceso por nombre y orden cronológico |
| 5 | Cola de espera | Cola con nodos: `shift` del arreglo es O(n) |
| 6 | Prioridad de urgencias con reloj | Dos colas: FIFO dentro de cada tipo |
| 7 | Deshacer y rehacer | Dos pilas: lo último que se hizo se deshace primero |
| 8 | Integración de las tres estructuras | Simulación + editor + historiales |
| 9 | Contar, listar y profundidad | Recursión sobre subcategorías de la misma forma |
| 10 | Ruta, paquete y rango | Recursión que cambia qué acumula |
| 11 | Recursión sobre la lista | Se usa la iterativa: la recursiva agota la pila |
| 12 | Demo y pruebas | Separar estructuras genéricas de dominio |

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
| Cadena interrumpida | 1 | $85.000 |
| Cadena restaurada | 3 | $275.000 |

**Conclusión**

Una cadena de nodos permite recorrer información siguiendo referencias. Modificar la propiedad `siguiente` cambia la conexión entre los nodos, mientras que reasignar la variable `actual` permite recorrerlos sin modificar la estructura original.

### MiniReto 2: La lista cuida sus extremos

- ¿Para qué usé la IA y qué problema tenía? Tenía escrita la ListaEnlazada y necesitaba
  saber qué pruebas pedía la guía y revisar mi MiniReto 1.
- ¿Qué le pregunté exactamente? Le pedí que me ayudara a seguir la guía paso a paso.
- ¿Cómo comprobé su respuesta? Ejecuté pruebas/lista.js y comparé cada una de las 6
  combinaciones con lo esperado. Revisé la guía y vi que debía cortar el enlace de la cabeza.
- ¿Qué usé, cambié o descarté? Usé la estructura de pruebas con una lista nueva por caso.
  Cambié pruebas/nodos.js para cortar el enlace de la cabeza. Mi código de ListaEnlazada
  no cambió.

### MiniReto 3:
  Usé Claude en modo acelerado para el MR3: me dio el código de buscar, insertarDespuesDe y eliminar. Comprobé con pruebas/insertar-eliminar.js (seis situaciones). Aprendí que al insertar hay que enlazar primero el nodo nuevo con el sucesor, y que al eliminar hay casos aparte para cabeza, cola y único nodo.

### MiniReto 4:
  Usé Claude en modo acelerado para RegistroClinico y la lógica de ultimaVacunacion. Comprobé con node src/reporte.js los totales de la guía (275.000, 265.000, 280.000) y con una prueba de dos vacunas. Aprendí que buscar devuelve la primera coincidencia, así que para la última vacuna hay que recorrer y guardar la más reciente. También que el costo 0 no se descarta al contar atenciones.

### MiniReto 5:
  Usé Claude para el código de Cola y el script de medición. Comprobé con pruebas/cola.js (cinco turnos y el caso de sacar el último) y con medirCola.js. Aprendí que la cola con dos referencias hace encolar y desencolar en O(1), y que shift en un arreglo es O(n).

### MiniReto 6:
  Usé Claude para Recepcion y la lógica del reloj de la simulación. Comprobé con pruebas/simulacion.js y comparé la tabla de salida con la de la guía (esperas 0, 10, 15, 0, 75, 80, 80 y promedios 8,33 y 58,75). Aprendí que una urgencia solo pasa primero cuando el consultorio se libera, y que quien llega justo en ese minuto ya cuenta como presente.

### MiniReto 7:
  Usé Claude para Pila, Editor y los métodos indiceDe e insertarEnPosicion. Comprobé con pruebas/editor.js los ocho pasos de Moodle. Aprendí que la pila da lo último que hice primero (LIFO), que hay que guardar la posición para deshacer una eliminación del medio, y que una acción nueva vacía la pila de rehacer.

### MiniReto 8:
  Usé Claude para conectar simulacion.js con Editor y RegistroClinico. Comprobé que al cierre hay siete atenciones y que Rocky conserva solo la suya. Aprendí que deshacer deja los historiales consistentes cuando se corrige un error de registro.

### MiniReto 9:
  Usé Claude para el código de las tres funciones recursivas. Comprobé con pruebas/catalogo.js los 9 servicios, los 3 niveles y el caso con Oftalmología (10 y 4). Aprendí que toda recursión se piensa con caso base, reducción y combinación.

### MiniReto 10:
  Usé Claude para buscarServicio, rutaDeServicio, precioPaquete y serviciosEnRango. Comprobé la ruta a Gata, el paquete de Cirugías (702.000 contra 631.800 con descuento repetido) y el rango. Aprendí a propagar el resultado apenas una rama encuentra lo buscado y a cambiar qué se acumula sin cambiar la forma de la recursión.

### MiniReto 11:
  Usé Claude para los métodos recursivos de la lista y los scripts de medición. Comprobé con pruebas/recursion.js y provoqué el RangeError con 100.000 nodos. Aprendí que la recursión sobre una lista gasta un marco de pila por nodo (O(n) de memoria) y que imprimirAlReves imprime al regresar de la llamada.

### MiniReto 12:
  Usé Claude para el demo.js, pruebas/todo.js y el comando para mover carpetas. Comprobé que node pruebas/todo.js da todo OK y que node demo.js muestra las cinco secciones, también desde un clon limpio. Aprendí a separar estructuras genéricas de lógica del dominio y a corregir rutas relativas con require.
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

### MiniReto 2 — La lista cuida sus extremos

`ListaEnlazada` guarda `cabeza`, `cola` y `tamanio`. Gracias a la `cola`, agregar al final no necesita recorrer la lista.

Seis combinaciones probadas en `pruebas/lista.js` (cada una con una lista nueva): insertar al inicio y al final con la lista vacía, con un nodo y con varios. En todas se revisa el orden, la cabeza, la cola y el tamaño.

**Qué cambia en cada combinación** (c = cabeza, f = cola, t = tamanio):

```
1. INICIO, lista vacía
   antes:   c→null, f→null, t=0
   después: c,f→[A], t=1            (cabeza y cola apuntan al nuevo)

2. INICIO, un nodo
   antes:   c,f→[A], t=1
   después: c→[B]→[A]←f, t=2        (B.siguiente = cabeza; cabeza = B; la cola no cambia)

3. INICIO, varios
   antes:   c→[A]→[B]←f, t=2
   después: c→[C]→[A]→[B]←f, t=3    (solo cambia la cabeza)

4. FINAL, lista vacía
   antes:   c→null, f→null, t=0
   después: c,f→[A], t=1            (cabeza y cola apuntan al nuevo)

5. FINAL, un nodo
   antes:   c,f→[A], t=1
   después: c→[A]→[B]←f, t=2        (A.siguiente = B; cola = B; la cabeza no cambia)

6. FINAL, varios
   antes:   c→[A]→[B]←f, t=2
   después: c→[A]→[B]→[C]←f, t=3    (solo cambia la cola)
```

Regla: en lista vacía cambian las dos referencias. Al insertar al inicio solo cambia la cabeza, y al final solo cambia la cola.

**Métodos de recorrido**

- `recorrer(callback)`: la lista controla el recorrido (empieza en `this.cabeza` y avanza con `siguiente` hasta `null`) y la función que recibe decide qué hacer con cada dato. Así el mismo método sirve para imprimir motivos o sumar costos.
- `aArreglo()`: usa `recorrer` con una función que va guardando cada dato en un arreglo. Sirve para comparar resultados en las pruebas.
- `estaVacia()` y `obtenerTamanio()`: devuelven si la lista no tiene nodos y cuántos tiene.

**Complejidad**

| Operación | Complejidad |
|---|---|
| `agregarAlInicio` / `agregarAlFinal` | O(1) |
| `recorrer` / `aArreglo` | O(n) |
| `estaVacia` / `obtenerTamanio` | O(1) |

**Cómo ejecutar las pruebas**

```bash
node pruebas/lista.js
```

### MiniReto 3 — Insertar y eliminar sin perder el resto

`buscar(condicion)` devuelve el primer dato que cumple o `null`. `insertarDespuesDe(condicion, dato)` primero enlaza el nodo nuevo con el sucesor y después cambia el enlace del anterior; si se hiciera al revés se perdería el resto de la lista. `eliminar(condicion)` devuelve el dato eliminado o `null`.

```
CABEZA   c→[A]→[B]→[C]←f   ⇒ cabeza = A.siguiente           c→[B]→[C]←f
MEDIO    c→[A]→[B]→[C]←f   ⇒ A.siguiente = B.siguiente      c→[A]→[C]←f
COLA     c→[A]→[B]→[C]←f   ⇒ cola = B; B.siguiente = null   c→[A]→[B]←f
ÚNICO    c,f→[A]           ⇒ cabeza = null; cola = null     (vacía)
```

**¿Por qué quitar la cola exige recorrer?** Cada nodo solo conoce a su sucesor. La cola no sabe quién la apunta, así que hay que partir de la cabeza hasta el nodo anterior a la cola: O(n).

Seis situaciones probadas en `pruebas/eliminar.js`: vacía, único nodo, cabeza, cola, dato ausente e insertar después de la cola.

| Operación | Complejidad |
|---|---|
| `buscar` | O(n) |
| `insertarDespuesDe` | O(n) buscar + O(1) enlazar |
| `eliminar` cabeza | O(1) |
| `eliminar` medio o cola | O(n) |

### MiniReto 4 — Una lista por mascota

`RegistroClinico` usa un `Map` (clave: nombre de la mascota, valor: su `ListaEnlazada`). `registrarAtencion` crea el historial la primera vez que aparece la mascota y agrega cada atención al final.

`buscar` devuelve la primera coincidencia, que sería la vacuna más antigua. Por eso `ultimaVacunacion` recorre el historial guardando la vacunación más reciente y luego usa `buscar` con una condición que identifica esa atención concreta.

El contador de atenciones y la suma de dinero responden preguntas distintas: el control posquirúrgico de Mía (costo 0) cuenta como atención.

| Operación | Lista con cabeza y cola | Arreglo de JavaScript |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder al elemento k | O(k), hasta O(n) | O(1) por índice |
| Buscar por condición | O(n) peor caso | O(n) peor caso |
| Quitar la primera atención | O(1) al mover la cabeza | O(n) con `shift` |

## Día 2 — Recepción, colas y pilas

### MiniReto 5 — Cola de espera (FIFO)

`Cola` reutiliza `Nodo` y mantiene dos referencias: por el **frente** sale el turno más antiguo y por el **final** entra el nuevo (primero en entrar, primero en salir).

```
encolar Lola, Toby, Mía:     frente→[Lola]→[Toby]→[Mía]←final
desencolar (sale Lola):      frente→[Toby]→[Mía]←final
desencolar el último turno:  frente = null, final = null
```

- **Encolar O(1):** `final.siguiente = nuevo; final = nuevo`, sin recorrer nada.
- **Desencolar O(1):** `frente = frente.siguiente`. Si no queda nadie, `final = null`.
- `verFrente` devuelve el turno sin sacarlo. Desencolar en cola vacía devuelve `null`.
- **Arreglo con `shift`:** `push` es O(1) amortizado, pero `shift` es O(n) porque desplaza todos los elementos.

Tiempos con 100.000 turnos (`node src/medirCola.js`):

| Estructura | Encolar (ms) | Desencolar (ms) |
|---|---:|---:|
| Cola con nodos | 6.447ms | 3.056ms |
| Arreglo (`push` / `shift`) | 4.966ms | 647.25ms |

### MiniReto 6 — Dos colas y un reloj

`Recepcion` tiene una cola de **urgencias** y otra de **consultas generales**. `registrarLlegada` elige la fila según el tipo y `llamarSiguiente` revisa primero las urgencias. Dentro de cada fila se conserva el orden de llegada (FIFO).

En `src/simulacion.js` hay un consultorio y atenciones de 20 minutos. Cuando el consultorio se libera: si nadie espera, el reloj salta a la próxima llegada; se incorporan todos los que llegaron hasta ese minuto, **incluido ese mismo minuto**; y se llama al siguiente.

**Traza a mano:**

| Reloj | Esperan (urgencias / generales) | Entra | Espera |
|---|---|---|---:|
| 08:00 | — / Toby | Toby | 0 |
| 08:20 | Luna / Max, Simón | Luna (urgencia primero) | 10 |
| 08:40 | Kira / Max, Simón, Nala | Kira | 15 |
| 09:00 | Rocky / Max, Simón, Nala | Rocky (llegó justo a las 09:00) | 0 |
| 09:20 | — / Max, Simón, Nala | Max | 75 |
| 09:40 | — / Simón, Nala | Simón | 80 |
| 10:00 | — / Nala | Nala | 80 |

Promedios: urgencias (10 + 15 + 0) / 3 ≈ **8,33 min**; generales (0 + 75 + 80 + 80) / 4 = **58,75 min**. Sin espera: 1 urgencia (Rocky) y 1 general (Toby).

```bash
node src/simulacion.js
node pruebas/simulacion.js
```

## Día 2 — Recepción, colas y pilas

### MiniReto 7 — Dos pilas: deshacer y rehacer

`Pila` (LIFO) usa nodos y una referencia al **tope**: `apilar` y `desapilar` solo tocan el tope, así que son O(1). En pila vacía devuelven `null`.

`Editor` trabaja sobre `RegistroClinico` con dos pilas. Cada acción guarda qué cambió, en qué mascota y en qué posición estaba. Deshacer aplica lo contrario y pasa la acción a la pila de rehacer; una acción nueva vacía la pila de rehacer. Al deshacer una eliminación intermedia, la atención vuelve al lugar que ocupaba (`insertarEnPosicion`).

| Paso | Acción | Historial | Pila deshacer | Pila rehacer |
|---:|---|---|---:|---:|
| 1 | agregar A | [A] | 1 | 0 |
| 2 | agregar B | [A, B] | 2 | 0 |
| 3 | eliminar A | [B] | 3 | 0 |
| 4 | deshacer | [A, B] | 2 | 1 |
| 5 | deshacer | [A] | 1 | 2 |
| 6 | rehacer | [A, B] | 2 | 1 |
| 7 | agregar C | [A, B, C] | 3 | 0 |
| 8 | rehacer | [A, B, C] | 3 | 0 |

```bash
node pruebas/editor.js
```

### MiniReto 8 — Recepción, editor e historiales conectados

Cada atención terminada en `src/simulacion.js` pasa por `Editor`. La simulación registra a propósito la atención de Nala en la mascota equivocada (Rocky), la deshace y la vuelve a registrar en la correcta. Al cierre quedan **siete** atenciones, una por mascota. Si aparecieran ocho, la entrada equivocada no se retiró antes de guardar la correcta.

```bash
node src/simulacion.js
```

| Estructura | Principio | Uso | Complejidades |
|---|---|---|---|
| `ListaEnlazada` | Secuencial | Historial de cada mascota | agregar inicio/final O(1); buscar, eliminar medio/cola O(n) |
| `Cola` | FIFO | Turnos de urgencias y generales | encolar O(1); desencolar O(1) |
| `Pila` | LIFO | Deshacer y rehacer | apilar O(1); desapilar O(1) |

## Día 3 — Recursión y cierre

### MiniReto 9 — Contar, listar y medir la profundidad

Cada categoría tiene servicios propios y puede contener subcategorías con la misma forma, por eso cada llamada recursiva le encarga a una subcategoría una parte más pequeña de la misma pregunta.

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| `contarServicios` | categoría sin hijas: solo sus propios | cada subcategoría | propios + suma de lo que devuelve cada hija |
| `listarCatalogo(cat, nivel)` | categoría sin hijas | cada subcategoría con `nivel + 1` | imprimir la categoría y luego sus ramas, con sangría |
| `profundidad` | sin hijas → 1 nivel | cada subcategoría | 1 + la mayor profundidad de las hijas |

Catálogo original: **9 servicios y 3 niveles**. Al agregar Oftalmología bajo Especializada: **10 servicios y 4 niveles**, sin cambiar las funciones.

**Pila de llamadas de `contarServicios(Cirugías)`:**

```
contarServicios(Cirugías)                    0 propios, espera a sus hijas
 ├─ contarServicios(Esterilización)          2 propios, sin hijas → devuelve 2
 └─ contarServicios(Limpieza dental)         1 propio, sin hijas → devuelve 1
 devuelve 0 + 2 + 1 = 3
```

### MiniReto 10 — Buscar un servicio y calcular un paquete

- `buscarServicio`: devuelve el objeto o `null`. Si una rama lo encuentra, el resultado se propaga de inmediato.
- `rutaDeServicio`: cada categoría antepone su nombre al camino que recibió de su hija. Ruta a Gata: `Patitas › Cirugías › Esterilización › Gata`. Peluquería devuelve `null`.
- `precioPaquete`: ahora lo que se acumula es el precio de toda la rama, y el descuento del 10 % se aplica **una sola vez**.
- `serviciosEnRango`: incluye ambos límites. Entre 80.000 y 150.000 hay cinco servicios.

| Forma | Cálculo | Resultado |
|---|---|---|
| Correcta | (280.000 + 350.000 + 150.000) × 0,9 | **702.000 COP** |
| Descuento en cada nivel | ((630.000 × 0,9) + (150.000 × 0,9)) × 0,9 | 631.800 COP |

| Llamada | Qué aporta | Devuelve |
|---|---|---|
| Esterilización | Gata y Perra | 2 servicios |
| Limpieza dental | Con anestesia | 1 servicio |
| Cirugías | 0 propios + 2 + 1 | 3 servicios |

### MiniReto 11 — Recorrer el historial con llamadas recursivas

`ListaEnlazada` tiene `tamanioRecursivo`, `costoTotalRecursivo`, `buscarRecursivo` e `imprimirAlReves`. Cada método llama a una auxiliar que recibe un nodo; si el nodo es `null`, llegó al final (devuelve 0, o `null` en la búsqueda).

`imprimirAlReves` visita primero el siguiente nodo e imprime el actual cuando regresa la llamada: sale la atención más reciente primero, sin arreglos ni pilas explícitas.

| Operación | Tiempo | Memoria auxiliar | Medición (5.000 nodos, x1000) |
|---|---|---|---|
| Tamaño almacenado | O(1) | O(1) | 0.249ms |
| Costo iterativo | O(n) | O(1) | 24.091ms |
| Costo recursivo | O(n) | O(n) pila de llamadas | 50.024ms |

Con 100.000 atenciones, `tamanioRecursivo()` termina con `RangeError: Maximum call stack size exceeded`: cada nodo ocupa un marco en la pila de llamadas. Obtener un tamaño ya almacenado cuesta O(1); contarlo visitando n nodos cuesta O(n).

**Versión usada en el motor:** la iterativa y el tamaño almacenado, porque no se rompen con historiales largos y usan memoria constante. La recursión se reserva para estructuras ramificadas como el catálogo, cuya profundidad es pequeña.
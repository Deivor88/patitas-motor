Día 1 / reto 1
================================================================================
                    ESTADO INICIAL DE LA LISTA ENLAZADA
================================================================================

  cabeza
    |
    v
+----------------------------------+    +----------------------------------+
| NODO 1 (vacuna)                   | -> | NODO 2 (peso)                  |
+----------------------------------+    +----------------------------------+
| dato:                            |    | dato:                            |
|   fecha: "02/02"                  |    |   fecha: "15/03"                  |
|   motivo: "vacuna anual"    |    |   motivo: "control de peso"       |
|   veterinario: "Dra. Ríos"        |    |   veterinario: "Dr. Gómez"        |
|   costo: 85000                    |    |   costo: 50000                    |
+----------------------------------+    +----------------------------------+
| siguiente: [ Referencia a peso ]    |    | siguiente: [ Referencia a limpieza dental ] --|
+----------------------------------+    +----------------------------------+ 
							                    |
+----------------------------------+			|
| NODO 3 (limpieza dental)         | <-----------
+----------------------------------+
| dato:                            |
|   fecha: "02/02"                  |
|   motivo: "limpieza dental"      |
|   veterinario: "Dra. Ríos"        |
|   costo: 150000                   |
+----------------------------------+
| siguiente: null                       |
+----------------------------------+ 


Costo total calculado: 85000 + 50000 + 150000 = 285000



================================================================================
             ESTADO TRAS ROMPER EL ENLACE (vacuna.siguiente = null)
================================================================================

  cabeza
    |
    v
+----------------------------------+    +----------------------------------+ ---> (Nodos huérfanos e inaccesibles
| NODO 1 (vacuna)                   |  x  | NODO 2 (peso)                  |		desde la referencia `cabeza`)
+----------------------------------+ --- +----------------------------------+
| dato:                            |     | dato:                            |
|   fecha: "02/02"                  |     |   fecha: "15/03"                  |
|   motivo: "vacuna anual"    |     |   motivo: "control de peso"       |
|   veterinario: "Dra. Ríos"        |     |   veterinario: "Dr. Gómez"        |
|   costo: 85000                    |     |   costo: 50000                    |
+----------------------------------+     +----------------------------------+
| siguiente: null                       |     |                                  |
+----------------------------------+     +----------------------------------+ 
							                    |
+----------------------------------+			|
| NODO 3 (limpieza dental)         |  -----X-----
+----------------------------------+
| dato:                            |
|   fecha: "02/02"                  |
|   motivo: "limpieza dental"      |
|   veterinario: "Dra. Ríos"        |
|   costo: 150000                   |
+----------------------------------+
|                                  |
+----------------------------------+ 

Costo total calculado: 85000

Al asignar `null` en el primer nodo, los siguientes quedan inaccesibles. El
recorrido solo imprime el primer nodo y suma su costo, porque al llegar a la
cabeza encuentra que su enlace siguiente es `null` y termina el ciclo.


Día 1 / reto 2
================================================================================
+--------------+    +----------------------+    +------------------------------+
|lista vacía   |    |lista con un nodo     |    |lista con dos nodos           |
+--------------+    +----------------------+    +------------------------------+
|cabeza -> null|    |cabeza -> nodo -> null|    |cabeza -> nodo -> nodo -> null|
+--------------+    +----------------------+    +------------------------------+


Día 1 / reto 3
================================================================================

Consideraremos una lista formada por los siguientes nodos:

  cabeza
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
    |                             ^
  cabeza                      colaFinal


1. ELIMINAR LA CABEZA (ELIMINAR EL PRIMER NODO)
================================================================================

  Estado inicial:

  cabeza
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+

  Operación:
  1. Guardar temporalmente el dato de N1.
  2. Mover cabeza a N2.
  3. Reducir longitud.
  4. Si la lista quedó vacía, mover también colaFinal a null.

  Complejidad:
  - Tiempo: O(1).
  - Explicación: cabeza apunta directamente al primer nodo y conocemos su
    siguiente nodo. Se realizan siempre las mismas operaciones sin recorrer
    la lista.
  - Espacio auxiliar: O(1).

  Resultado:

  cabeza
    |
    v
  +---------+      +---------+
  |   N2    | ---->|   N3    | ----> null
  |  dato B |      |  dato C |
  +---------+      +---------+
    |                             ^
  cabeza                      colaFinal

  N1 queda eliminado de la lista y ya no tiene enlaces hacia él.


2. ELIMINAR UN NODO INTERMEDIO
================================================================================

  Estado inicial:

  cabeza
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+

  Operación:
  1. Recorrer la lista hasta encontrar el nodo anterior al nodo que se desea eliminar.
  2. Guardar temporalmente el nodo B que será eliminado.
  3. Hacer que el nodo anterior N1 apunte directamente al nodo siguiente N3.
  4. Reducir longitud.

  Complejidad:
  - Tiempo: O(n) en el peor caso y O(n) en promedio.
  - Explicación: como no conocemos directamente el nodo anterior, es necesario
    recorrer la lista desde cabeza hasta alcanzar la posición intermedia.
  - Espacio auxiliar: O(1).

  Cambio del puntero:

  +---------+                        +---------+
  |   N1    | ---------------------->|   N3    | ----> null
  |  dato A |                        |  dato C |
  +---------+                        +---------+
       |
       X
  +---------+
  |   N2    |  nodo eliminado
  |  dato B |
  +---------+
       x
       | N2.siguiente ya no es alcanzable desde la cabeza
       v
      null

  Resultado:

  cabeza
    |
    v
  +---------+      +---------+
  |   N1    | ---->|   N3    | ----> null
  |  dato A |      |  dato C |
  +---------+      +---------+
    |                             ^
  cabeza                      colaFinal

  N1 pasa a apuntar a N3: no se actualizan `cabeza` ni `colaFinal`.


3. ELIMINAR LA COLA (ELIMINAR EL ÚLTIMO NODO)
================================================================================

  Estado inicial:

  cabeza
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
                              |             ^
                            colaFinal        |

  Operación:
  1. Recorrer la lista hasta encontrar el nodo anterior a colaFinal (N2).
  2. Guardar temporalmente el dato de colaFinal (N3).
  3. Hacer que N2.siguiente sea null.
  4. Mover colaFinal a N2.
  5. Reducir longitud.

  Complejidad:
  - Tiempo: O(n).
  - Explicación: aunque colaFinal permite llegar inmediatamente a N3, una lista
    simplemente enlazada solo guarda un enlace hacia el siguiente nodo. Por
    ello, no podemos ir hacia atrás desde colaFinal hasta conocer el nodo anterior
    N2. Se debe recorrer la lista desde cabeza hasta encontrar el nodo cuya
    referencia siguiente apunte a colaFinal.
  - Espacio auxiliar: O(1).
  - Caso especial: si la lista tiene un solo nodo, se puede eliminar en O(1),
    porque cabeza y final son el mismo nodo y no hay que buscar un nodo anterior.

  Cambio del puntero:

  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | - - -X   N3    |
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
                        |
                       colaFinal

  Resultado:

  cabeza
    |
    v
  +---------+      +---------+
  |   N1    | ---->|   N2    | ----> null
  |  dato A |      |  dato B |
  +---------+      +---------+
    |                             ^
  cabeza                      colaFinal

  N3 queda eliminado y `colaFinal` pasa a apuntar a N2.


Tabla comparativa: ListaEnlazada vs. arreglo
================================================================================

| Operación | Lista simplemente enlazada (`ListaEnlazada`) | Arreglo |
|---|---:|---:|
| Agregar al final | O(1) con referencia a `colaFinal` | O(1) promedio/amortizado; puede ser O(n) al redimensionar |
| Agregar al inicio | O(1) | O(n), porque desplaza los elementos existentes |
| Acceder a la posición k | O(k) en promedio y O(n) en el peor caso | O(1) |
| Buscar un elemento | O(n) | O(n) en búsqueda secuencial |
| Eliminar el primer elemento | O(1) | O(n), porque desplaza los elementos restantes |

En una lista enlazada no existe acceso directo por índice: para llegar a la
posición k se debe avanzar desde `cabeza`. En cambio, un arreglo permite calcular
directamente la ubicación de memoria de un índice.

Al agregar al final de un arreglo, la operación normalmente cuesta O(1), pero
cuando se llena su capacidad puede requerir asignar otro bloque de memoria y
copiar todos los elementos, con un costo temporal de O(n). Al eliminar el primer
elemento de un arreglo también es necesario mover los elementos siguientes hacia
la izquierda.


Día 2 / reto 5
================================================================================
COLA: ENCOLAR A LOLA, TOBY Y MÍA Y DESENCOLAR UNA VEZ
================================================================================

Después de encolar Lola, Toby y Mía, los elementos entran en ese mismo orden:

  frente                                           final
    |                                               |
    v                                               v
  +----------+     +----------+     +----------+
  |   Lola   | --> |   Toby   | --> |   Mía    | --> null
  +----------+     +----------+     +----------+

  frente = Lola
  final  = Mía

Al desencolar una vez se elimina el elemento ubicado en `frente`, es decir,
Lola. La referencia `frente` avanza al siguiente nodo y Toby pasa a ser el
primer elemento de la cola.

  Estado después de desencolar una vez:

  frente                           final
    |                               |
    v                               v
  +----------+     +----------+
  |   Toby   | --> |   Mía    | --> null
  +----------+     +----------+

  frente = Toby
  final  = Mía

La operación respeta el principio PEPS: el primer elemento en entrar a la cola,
Lola, fue también el primer elemento en salir.


Comparación: Cola enlazada y arreglo con agregar al final/quitar del inicio
================================================================================

Se midió el tiempo de encolar 100.000 turnos y después desencolar los 100.000
turnos en cada implementación. Los tiempos reportados son la mediana de tres
ejecuciones consecutivas en Node.js v26.13.0. La creación de los datos de prueba
se hizo antes de iniciar el cronómetro.

| Implementación | Encolar 100.000 turnos | Desencolar 100.000 turnos |
|---|---:|---:|
| `Cola` enlazada (`encolar` / `desencolar`) | 4,44 ms | 1,99 ms |
| Arreglo (agregar al final / quitar del inicio) | 3,50 ms | 9.399,38 ms (aprox. 9,40 s) |

Complejidad de cada operación:

| Operación | `Cola` enlazada | Arreglo |
|---|---:|---:|
| Encolar / agregar al final | O(1) | agregar al final: O(1) amortizado |
| Desencolar / quitar del inicio | O(1) | quitar del inicio: O(n) |

La `Cola` enlazada mantiene referencias directas a `frente` y `final`: para
encolar enlaza el nuevo nodo al final y actualiza `final`; para desencolar avanza
`frente` al siguiente nodo. Ninguna de las dos operaciones necesita recorrer o
mover los demás nodos, por eso cada una es O(1).

En un arreglo, agregar al final suele costar O(1) amortizado, aunque una
expansión de capacidad puede costar O(n). Quitar del inicio elimina el elemento de índice cero y debe
desplazar los elementos restantes para ocupar ese espacio, así que cada
desencolado cuesta O(n). Por lo tanto, desencolar repetidamente los 100.000
elementos cuesta O(n²) en total, mientras que vaciar la cola enlazada cuesta
O(n) en total. Los tiempos medidos dependen del equipo y del entorno; las
complejidades explican la diferencia de rendimiento observada.


Día 2 / simulación manual de recepción
================================================================================

Supuestos para el cálculo:
- Un solo consultorio.
- Cada atención dura 20 minutos.
- Se atienden primero las urgencias y se conserva PEPS dentro de cada tipo.
- Solo puede iniciar atención una mascota que ya haya llegado.

Llegadas y clasificación:
- Generales: Lola (08:05), Toby (08:12) y Max (08:27).
- Urgentes: Mía (08:19) y Luna (08:34).

| Orden | Mascota | Tipo | Llegada | Inicio | Fin | Espera |
|---:|---|---|---:|---:|---:|---:|
| 1 | Lola | General | 08:05 | 08:05 | 08:25 | 0 min |
| 2 | Mía | Urgente | 08:19 | 08:25 | 08:45 | 6 min |
| 3 | Luna | Urgente | 08:34 | 08:45 | 09:05 | 11 min |
| 4 | Toby | General | 08:12 | 09:05 | 09:25 | 53 min |
| 5 | Max | General | 08:27 | 09:25 | 09:45 | 58 min |

Cálculo paso a paso:
1. A las 08:05 solo ha llegado Lola, por eso inicia de inmediato y termina a las
   08:25. No se puede adelantar la atención de las mascotas que llegarán después.
2. A las 08:25 ya esperan Toby y Mía. Mía tiene prioridad urgente, así que inicia
   a las 08:25 y termina a las 08:45.
3. A las 08:45 Luna ya llegó y es urgente; se atiende antes que Toby, que es
   general. Luna termina a las 09:05.
4. A las 09:05 no quedan urgencias esperando. Toby inicia y termina a las 09:25.
5. Max, que llegó a las 08:27, inicia a las 09:25 y termina a las 09:45.

El orden final es Lola, Mía, Luna, Toby y Max. La prioridad no permite atender
antes de la llegada: por eso Lola comienza primero aunque después lleguen
mascotas urgentes.


Día 2 / reto 6
================================================================================
COMPARACIÓN DEL PROGRAMA CON EL CÁLCULO MANUAL
================================================================================

Al ejecutar `node src/dominio/simulacion.js`, el programa muestra otro ejemplo: Toby,
Luna, Kira, Rocky, Max, Simón y Nala, con horarios de llegada diferentes. Por
eso, esa salida no se puede comparar directamente con el cálculo manual de Lola,
Toby, Mía, Max y Luna.

Síntoma:
- La ejecución predeterminada presenta otra cantidad de mascotas y otro orden
  que la tabla manual.

Hipótesis:
- `turnosSabadoManana` en `simulacion.js` contiene datos de demostración
  distintos de los cinco turnos utilizados para el cálculo manual. La diferencia
  observada proviene de las entradas, no de la regla de prioridad.

Corrección para comparar el mismo caso:
- Ejecutar `simularManana` con las llegadas y tipos de la tabla manual, duración
  de 20 minutos y un solo consultorio. Solo se encolan los turnos que ya llegaron;
  la prioridad urgente se aplica cuando el consultorio queda libre.

| Orden | Mascota | Inicio manual | Inicio del programa | Fin del programa | Espera |
|---:|---|---:|---:|---:|---:|
| 1 | Lola | 08:05 | 08:05 | 08:25 | 0 min |
| 2 | Mía | 08:25 | 08:25 | 08:45 | 6 min |
| 3 | Luna | 08:45 | 08:45 | 09:05 | 11 min |
| 4 | Toby | 09:05 | 09:05 | 09:25 | 53 min |
| 5 | Max | 09:25 | 09:25 | 09:45 | 58 min |

Resultado:
- Con las mismas entradas, el orden, las horas de inicio y las esperas coinciden
  con el cálculo manual; no se encontró un error en la simulación.
- Para que la ejecución directa del archivo reproduzca esta comparación, se debe
  sustituir el arreglo de demostración por los cinco turnos de este reto o dejar
  ambos escenarios claramente identificados.


Día 2 / reto 7
================================================================================
PRUEBA DE LAS PILAS DESHACER Y REHACER
================================================================================

Se ejecutó la secuencia: agregar A, agregar B, eliminar A, deshacer, deshacer,
rehacer, agregar C y rehacer.

Los contenidos de las pilas se muestran desde la base hasta el tope:

| Paso | Operación | Pila deshacer (base → tope) | Pila rehacer (base → tope) |
|---:|---|---|---|
| 1 | Agregar A | Agregar A | Vacía |
| 2 | Agregar B | Agregar A, Agregar B | Vacía |
| 3 | Eliminar A | Agregar A, Agregar B, Eliminar A | Vacía |
| 4 | Deshacer | Agregar A, Agregar B | Eliminar A |
| 5 | Deshacer | Agregar A | Eliminar A, Agregar B |
| 6 | Rehacer | Agregar A, Agregar B | Eliminar A |
| 7 | Agregar C | Agregar A, Agregar B, Agregar C | Vacía |
| 8 | Rehacer | Agregar A, Agregar B, Agregar C | Vacía |

Al deshacer en el paso 4 se revierte la eliminación y A vuelve a los registros.
Al deshacer en el paso 5 se revierte la adición de B. El rehacer del paso 6
recupera B. Al agregar C en el paso 7 se borra el historial de rehacer, porque
se creó una nueva acción; por eso el rehacer del paso 8 no encuentra ninguna
acción y no cambia las pilas.

Durante la prueba se detectaron y corrigieron dos bloqueos:
- Síntoma: el editor no podía cargarse porque la ruta de importación del registro
  no coincidía con la estructura del proyecto. Corrección: se actualizó la ruta
  al módulo `RegistroClinico` y se conservó la opción de recibir otro registro.
- Síntoma: al agregar una acción se producía un error porque `Pila` no tenía
  el método `limpiar()` que el editor invoca para vaciar rehacer. Corrección: se
  añadió ese método a la pila.

Tras esos ajustes, la secuencia completa se ejecutó y el estado final contiene
los registros A, B y C; la pila de rehacer queda vacía.


Resumen de estructuras de datos del motor
================================================================================

| Estructura | Principio | Uso en Patitas | Operaciones principales y complejidad |
|---|---|---|---|
| `Nodo` | Secuencial: enlaza con el siguiente nodo | Guarda un dato y la referencia `siguiente` en listas y colas | Leer o actualizar `dato`/`siguiente`: O(1); recorrer enlaces: O(n) |
| `ListaEnlazada` | Secuencial | Mantiene historiales clínicos y permite recorrerlos en orden | Agregar al inicio/final: O(1); eliminar primero: O(1); eliminar último: O(n); buscar, recorrer, insertar después de un elemento o eliminar por criterio: O(n) |
| `Cola` | PEPS | Mantiene turnos de recepción; hay una cola urgente y otra general | Encolar, desencolar, ver el frente y consultar tamaño: O(1) |
| `Pila` | UEPS | Guarda acciones de deshacer y rehacer del editor | Apilar/desapilar: O(1) amortizado; ver tope: O(1); limpiar n elementos: O(n) |
| mapa | Acceso por clave; no es PEPS ni UEPS | Asocia el nombre de cada mascota con su historial o sus atenciones | `get`, `set` y `has`: O(1) promedio; recorrer nombres/entradas: O(n) |
| Arreglo | Secuencial por índice | Ordena los turnos por llegada y acumula el horario y los reportes | Acceder por índice: O(1); agregar al final: O(1) amortizado; recorrer: O(n); ordenar: O(n log n) |

En recepción, cada cola conserva PEPS y `Recepcion` elige primero la cola urgente;
si no hay urgencias pendientes, llama al siguiente turno general. En el editor,
cada acción nueva se apila en deshacer y vacía rehacer; `deshacer` y `rehacer`
mueven una acción entre pilas.


Día 3 / reto 9
================================================================================
ANÁLISIS RECURSIVO DEL CATÁLOGO JERÁRQUICO
================================================================================

El catálogo es un árbol: cada categoría contiene servicios propios y puede tener
subcategorías. La reducción ocurre al continuar el cálculo sobre cada
subcategoría, hasta llegar a un nodo nulo o una categoría sin hijas.

1. `contarServicios(nodo)`

- Caso base: si `nodo` es nulo, devuelve 0; no hay servicios que contar.
- Reducción: aplica la función recursivamente a cada elemento de
  `nodo.subcategorias`.
- Combinación: suma la cantidad de servicios propios del nodo y los conteos de
  todas sus subcategorías.
- Fórmula: `serviciosPropios + suma(conteo(hijo))`.

2. `listarCatalogo(categoria, nivel)`

- Caso base: si `nodo` es nulo, devuelve una lista vacía.
- Reducción: continúa recursivamente por cada subcategoría, pasando como ruta
  la ruta actual extendida con el nombre del nodo.
- Combinación: crea los elementos correspondientes a los servicios del nodo,
  adjuntándoles su ruta, y concatena los listados de las subcategorías en orden.
- Resultado: una lista plana de servicios con su ruta jerárquica completa.

3. `profundidad(categoria)`

- Caso base: si `nodo` es nulo, devuelve 0. Si no tiene subcategorías, devuelve
  1, pues el nodo hoja forma un nivel.
- Reducción: calcula recursivamente la profundidad de cada subcategoría.
- Combinación: toma la mayor profundidad de las hijas y suma 1 por el nivel del
  nodo actual.
- Fórmula: `1 + máximo(profundidad(hijo))`.


Traza de la pila de llamadas: `contarServicios("Cirugías")`
================================================================================

La pila se muestra desde la base hasta el tope. “Cirugías” no tiene servicios
propios y contiene dos subcategorías hoja.

| Paso | Llamada / retorno | Pila de llamadas (base → tope) | Cálculo |
|---:|---|---|---|
| 1 | Entra a `contarServicios("Cirugías")` | Cirugías | Servicios propios: 0 |
| 2 | Entra a `contarServicios("Esterilización")` | Cirugías → Esterilización | Servicios propios: 2; no tiene hijas |
| 3 | Retorna de Esterilización | Cirugías | Retorna 2; acumulado de subcategorías: 2 |
| 4 | Entra a `contarServicios("Limpieza dental")` | Cirugías → Limpieza dental | Servicios propios: 1; no tiene hijas |
| 5 | Retorna de Limpieza dental | Cirugías | Retorna 1; acumulado de subcategorías: 2 + 1 = 3 |
| 6 | Retorna de Cirugías | Vacía | Combina 0 propios + 3 de subcategorías = 3 |

El recorrido es en profundidad: completa la primera subcategoría antes de
continuar con la siguiente. El resultado de `contarServicios("Cirugías")` es
**3 servicios**.


Día 3 / reto 10
================================================================================
ERROR COMÚN: APLICAR EL DESCUENTO EN CADA LLAMADA RECURSIVA
================================================================================

En `precioPaquete`, el descuento del 10% corresponde al paquete completo y debe
aplicarse una sola vez, después de sumar todos sus servicios. Para ver el error,
supongamos que cada llamada devuelve `(serviciosPropios + subtotalHijos) * 0,9`.
Cada categoría volvería a descontar los servicios que ya fueron descontados por
sus subcategorías.

| Categoría | Suma recibida antes del descuento repetido | Retorno incorrecto (90%) |
|---|---:|---:|
| Oftalmología | $220.000 | $198.000 |
| Especializada | $240.000 + $198.000 = $438.000 | $394.200 |
| Consultas | $150.000 + $394.200 = $544.200 | $489.780 |
| Esterilización | $630.000 | $567.000 |
| Limpieza dental | $150.000 | $135.000 |
| Cirugías | $0 + $567.000 + $135.000 = $702.000 | $631.800 |
| Vacunas | $130.000 | $117.000 |
| Patitas | $0 + $489.780 + $631.800 + $117.000 = $1.238.580 | $1.114.722 |

El subtotal real de los servicios es $1.520.000. Aplicando el descuento una sola
vez al final: $1.520.000 × 0,9 = **$1.368.000**. Aplicarlo en cada retorno daría
**$1.114.722**, es decir, $253.278 menos de lo debido. El descuento acumulado
dependería de cuántos niveles tenga cada servicio, por lo que ya no sería un
descuento único del 10% sobre el paquete.

La forma correcta es que la recursión solo sume los precios; al terminar esa
suma, `precioPaquete` calcula una vez el factor `1 - descuentoPorcentaje / 100`.


Día 3 / reto 11
================================================================================
RECURSIÓN, PILA DE LLAMADAS Y VERSIONES OFICIALES
================================================================================

¿Por qué la pila de llamadas hace el trabajo por nosotros?

Cada vez que una función se llama a sí misma, JavaScript guarda automáticamente
un marco de ejecución con el nodo actual, sus variables locales y el punto al
que debe regresar. Los marcos quedan apilados mientras se resuelve la llamada
recursiva. Al alcanzar el caso base, el motor desapila los marcos en orden
inverso y combina los resultados. No hace falta crear manualmente esa pila, pero
cada llamada ocupa memoria: con una profundidad n, el espacio auxiliar puede ser
O(n).

Prueba con 100.000 atenciones:

- Se creó una lista con 100.000 objetos de atención, cada uno con `id` y `costo`.
- `tamanioRecursivo()` terminó con `RangeError` por superar el límite máximo de
  profundidad de la pila de llamadas en Node.js v26.13.0.
- `obtenerTamanio()` devolvió correctamente `100000`, porque consulta el contador
  que la lista mantiene al agregar o quitar nodos.

El fallo no significa que se hayan perdido atenciones: la lista seguía teniendo
100.000 nodos. La recursión necesitó conservar demasiados marcos simultáneos y
superó el límite de pila del motor. Por eso, aunque la recursión simplifica el
código, su memoria O(n) de pila limita la profundidad que puede procesar.

| Operación | Versión iterativa: tiempo / memoria | Versión recursiva: tiempo / memoria | Versión oficial en el motor |
|---|---|---|---|
| Consultar tamaño | Recorrer con ciclo: O(n) / O(1); `obtenerTamanio()` usa el contador: O(1) / O(1) | `tamanioRecursivo()`: O(n) / O(n) en pila | `obtenerTamanio()` con contador; O(1) y evita recorrer y desbordar la pila |
| Sumar costos | `costoTotal()` con `recorrer()`: O(n) / O(1) | `costoTotalRecursivo()`: O(n) / O(n) en pila | `costoTotal()`; procesa cada atención sin crear n marcos |
| Buscar una atención | `buscar()`: O(n) peor caso / O(1) | `buscarRecursivo()`: O(n) peor caso / O(n) en pila | Iterativa; misma búsqueda lineal, menos memoria auxiliar y sin riesgo de desbordamiento |
| Imprimir al revés | `imprimirAlReves()` recorre, guarda en arreglo e imprime: O(n) / O(n) en memoria auxiliar | `imprimirAlRevesRecursivo()`: O(n) / O(n) en pila | `imprimirAlReves()` iterativa; evita depender del límite de llamadas recursivas |

Para las operaciones lineales, ambas variantes hacen trabajo O(n), pero la
iterativa mantiene una cantidad constante de variables locales. La impresión
inversa necesita conservar el orden para emitirlo al revés: la variante iterativa
implementada usa memoria O(n) dinámica, mientras la recursiva consume O(n) de
la pila limitada de llamadas. Las versiones recursivas se conservan como
ejemplos didácticos; las decisiones de la tabla indican cuáles usar como
operaciones oficiales del motor.


Cierre de bitácora: resumen de MiniRetos y estructuras elegidas
================================================================================

| MiniReto | Qué se construyó | Estructura elegida y motivo |
|---|---|---|
| Día 1 / reto 1 | Enlace manual de tres atenciones y demostración de qué ocurre al romper `siguiente` | `Nodo` y lista simplemente enlazada: permiten mostrar los enlaces y la pérdida de acceso a nodos desconectados |
| Día 1 / reto 2 | Estados de lista vacía, con un nodo y con dos nodos | Lista enlazada con `cabeza`, `colaFinal` y `longitud` para distinguir correctamente cada estado |
| Día 1 / reto 3 | Eliminación de cabeza, nodo intermedio y cola | Lista simplemente enlazada: cabeza O(1); nodo intermedio y cola requieren encontrar el nodo anterior |
| Día 2 / reto 5 | Encolar Lola, Toby y Mía; desencolar una vez | Cola enlazada PEPS con referencias al frente y al final, para insertar y retirar en O(1) |
| Día 2 / reto 6 | Simular llegadas y atención con urgencias y un consultorio | Dos colas PEPS (urgente/general) y avance por eventos; solo se considera a quienes ya llegaron |
| Día 2 / reto 7 | Deshacer y rehacer una secuencia de acciones | Dos pilas UEPS: la acción más reciente es la primera que se revierte o se reaplica |
| Día 3 / reto 9 | Contar servicios, imprimir catálogo y calcular profundidad | Árbol jerárquico y recursión, que desciende por subcategorías y combina sus resultados |
| Día 3 / reto 10 | Calcular precio de paquete con descuento | Recorrido recursivo para sumar precios y aplicación del descuento una sola vez al subtotal |
| Día 3 / reto 11 | Comparar recorrido iterativo y recursivo, incluida una lista de 100.000 atenciones | Lista enlazada con contador para tamaño; iteración para recorrer, sumar y buscar; recursión queda como apoyo didáctico por el límite de pila. Para imprimir al revés se elige una estructura auxiliar explícita en lugar de profundizar la pila de llamadas |

En Patitas v1.0, el mapa relaciona cada mascota con su historial de lista
enlazada; recepción usa colas, el editor usa pilas, el catálogo se representa
como árbol y la simulación usa arreglos para ordenar turnos y construir el
horario. La demostración final reúne esos componentes en `node demostracion.js`, y
`node pruebas/completas.js` verifica casos normales y de borde.
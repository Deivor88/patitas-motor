Día 1 / reto 1
================================================================================
                    ESTADO INICIAL DE LA LISTA ENLAZADA
================================================================================

  header
    |
    v
+----------------------------------+    +----------------------------------+
| NODO 1 (vacunation)              | -> | NODO 2 (weight)                  |
+----------------------------------+    +----------------------------------+
| data:                            |    | data:                            |
|   date: "02/02"                  |    |   date: "15/03"                  |
|   motive: "annual vacunation"    |    |   motive: "control weight"       |
|   veterinary: "Dra. Ríos"        |    |   veterinary: "Dr. Gomez"        |
|   cost: 85000                    |    |   cost: 50000                    |
+----------------------------------+    +----------------------------------+
| next: [ Referencia a weight ]    |    | next: [ Ref. dental_cleaning ] --|
+----------------------------------+    +----------------------------------+ 
							                    |
+----------------------------------+			|
| NODO 3 (dental cleaning)         | <-----------
+----------------------------------+
| data:                            |
|   date: "02/02"                  |
|   motive: "dental cleaning"      |
|   veterinary: "Dra. Ríos"        |
|   cost: 150000                   |
+----------------------------------+
| next: null                       |
+----------------------------------+ 


Total cost calculado: 85000 + 50000 + 150000 = 285000



================================================================================
             ESTADO TRAS ROMPER EL ENLACE (vacunation.next = null)
================================================================================

  header
    |
    v
+----------------------------------+     +----------------------------------+ ---> (Nodos huérfanosinaccesibles 
| NODO 1 (vacunation)              |  x  | NODO 2 (weight)                  |		desde la cabecera 'header')
+----------------------------------+ --- +----------------------------------+
| data:                            |     | data:                            |
|   date: "02/02"                  |     |   date: "15/03"                  |
|   motive: "annual vacunation"    |     |   motive: "control weight"       |
|   veterinary: "Dra. Ríos"        |     |   veterinary: "Dr. Gomez"        |
|   cost: 85000                    |     |   cost: 50000                    |
+----------------------------------+     +----------------------------------+
| next: null                       |     |                                  |
+----------------------------------+     +----------------------------------+ 
							                    |
+----------------------------------+			|
| NODO 3 (dental cleaning)         |  -----X-----
+----------------------------------+
| data:                            |
|   date: "02/02"                  |
|   motive: "dental cleaning"      |
|   veterinary: "Dra. Ríos"        |
|   cost: 150000                   |
+----------------------------------+
|                                  |
+----------------------------------+ 

Total cost calculado: 85000

Al asignar null en el primer nodo los siguientes se pierden y solo imprime el primer nodo con sus datos y la sumatoria de costos solo seria del primer nodo por que en el ciclo entra en la cabeza y que el siguiente es null y ahi termina el ciclo


Día 1 / reto 2
================================================================================
+--------------+    +----------------------+    +------------------------------+
|lista vacía   |    |lista con un nodo     |    |lista con dos nodos           |
+--------------+    +----------------------+    +------------------------------+
|header -> null|    |header -> node -> null|    |header -> node -> node -> null|
+--------------+    +----------------------+    +------------------------------+


Día 1 / reto 3
================================================================================

Consideraremos una lista formada por los siguientes nodos:

  head
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
    |                             ^
  header                      tail


1. ELIMINAR LA CABEZA (ELIMINAR EL PRIMER NODO)
================================================================================

  Estado inicial:

  head
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+

  Operación:
  1. Guardar temporalmente el dato de N1.
  2. Mover head a N2.
  3. Reducir length.
  4. Si la lista quedó vacía, mover también tail a null.

  Complejidad:
  - Tiempo: O(1).
  - Explicación: head apunta directamente al primer nodo y conocemos su
    siguiente nodo. Se realizan siempre las mismas operaciones sin recorrer
    la lista.
  - Espacio auxiliar: O(1).

  Resultado:

  head
    |
    v
  +---------+      +---------+
  |   N2    | ---->|   N3    | ----> null
  |  dato B |      |  dato C |
  +---------+      +---------+
    |                             ^
  header                      tail

  N1 queda eliminado de la lista y ya no tiene enlaces hacia él.


2. ELIMINAR UN NODO INTERMEDIO
================================================================================

  Estado inicial:

  head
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
  4. Reducir length.

  Complejidad:
  - Tiempo: O(n) en el peor caso y O(n) en promedio.
  - Explicación: como no conocemos directamente el nodo anterior, es necesario
    recorrer la lista desde head hasta alcanzar la posición intermedia.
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
       | N2.next ya no es alcanzable desde la cabeza
       v
      null

  Resultado:

  head
    |
    v
  +---------+      +---------+
  |   N1    | ---->|   N3    | ----> null
  |  dato A |      |  dato C |
  +---------+      +---------+
    |                             ^
  header                      tail

  N1 pasa a apuntar a N3: no se avanza el head ni el tail.


3. ELIMINAR LA COLA (ELIMINAR EL ÚLTIMO NODO)
================================================================================

  Estado inicial:

  head
    |
    v
  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | ---->|   N3    | ----> null
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
                              |             ^
                            tail            |

  Operación:
  1. Recorrer la lista hasta encontrar el nodo anterior a tail (N2).
  2. Guardar temporalmente el dato de tail (N3).
  3. Hacer que N2.next sea null.
  4. Mover tail a N2.
  5. Reducir length.

  Complejidad:
  - Tiempo: O(n).
  - Explicación: aunque tail permite llegar inmediatamente a N3, una lista
    simplemente enlazada solo guarda un enlace hacia el siguiente nodo. Por
    ello, no podemos ir hacia atrás desde tail hasta conocer el nodo anterior
    N2. Se debe recorrer la lista desde head hasta encontrar el nodo cuya
    referencia next apunte a tail.
  - Espacio auxiliar: O(1).
  - Caso especial: si la lista tiene un solo nodo, se puede eliminar en O(1),
    porque head y tail son el mismo nodo y no hay que buscar un nodo anterior.

  Cambio del puntero:

  +---------+      +---------+      +---------+
  |   N1    | ---->|   N2    | - - -X   N3    |
  |  dato A |      |  dato B |      |  dato C |
  +---------+      +---------+      +---------+
                        |
                       tail

  Resultado:

  head
    |
    v
  +---------+      +---------+
  |   N1    | ---->|   N2    | ----> null
  |  dato A |      |  dato B |
  +---------+      +---------+
    |                             ^
  header                      tail

  N3 queda eliminado y tail pasa a apuntar a N2.


Tabla comparativa: ListaEnlazada vs. arreglo
================================================================================

| Operación | Lista simplemente enlazada (`ListaEnlazada`) | Arreglo |
|---|---:|---:|
| Agregar al final | O(1) con referencia a `tail` | O(1) promedio/amortizado; puede ser O(n) al redimensionar |
| Agregar al inicio | O(1) | O(n), porque desplaza los elementos existentes |
| Acceder a la posición k | O(k) en promedio y O(n) en el peor caso | O(1) |
| Buscar un elemento | O(n) | O(n) en búsqueda secuencial |
| Eliminar el primer elemento | O(1) | O(n), porque desplaza los elementos restantes |

En una lista enlazada no existe acceso directo por índice: para llegar a la
posición k se debe avanzar desde `head`. En cambio, un arreglo permite calcular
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

La operación respeta el principio FIFO: el primer elemento en entrar a la cola,
Lola, fue también el primer elemento en salir.


Comparación: Cola enlazada y arreglo con push/shift
================================================================================

Se midió el tiempo de encolar 100.000 turnos y después desencolar los 100.000
turnos en cada implementación. Los tiempos reportados son la mediana de tres
ejecuciones consecutivas en Node.js v26.13.0. La creación de los datos de prueba
se hizo antes de iniciar el cronómetro.

| Implementación | Encolar 100.000 turnos | Desencolar 100.000 turnos |
|---|---:|---:|
| `Cola` enlazada (`encolar` / `desencolar`) | 4,44 ms | 1,99 ms |
| Arreglo (`push` / `shift`) | 3,50 ms | 9.399,38 ms (aprox. 9,40 s) |

Complejidad de cada operación:

| Operación | `Cola` enlazada | Arreglo |
|---|---:|---:|
| Encolar / agregar al final | O(1) | `push`: O(1) amortizado |
| Desencolar / quitar del inicio | O(1) | `shift`: O(n) |

La `Cola` enlazada mantiene referencias directas a `front` y `rear`: para
encolar enlaza el nuevo nodo al final y actualiza `rear`; para desencolar avanza
`front` al siguiente nodo. Ninguna de las dos operaciones necesita recorrer o
mover los demás nodos, por eso cada una es O(1).

En un arreglo, `push` agrega al final en O(1) amortizado, aunque una expansión de
capacidad puede costar O(n). `shift` elimina el elemento de índice cero y debe
desplazar los elementos restantes para ocupar ese espacio, así que cada
desencolado cuesta O(n). Por lo tanto, desencolar repetidamente los 100.000
elementos cuesta O(n²) en total, mientras que vaciar la cola enlazada cuesta
O(n) en total. Los tiempos medidos dependen del equipo y del entorno; las
complejidades explican la diferencia de rendimiento observada.
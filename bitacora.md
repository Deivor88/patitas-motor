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


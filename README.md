# Patitas Motor

## Descripción

Patitas Motor es un proyecto educativo en JavaScript que aplica estructuras de
datos a la atención clínica de mascotas. Incluye historiales clínicos, recepción
de turnos con prioridad y una simulación de la jornada con horarios de llegada,
inicio y fin de atención, y tiempos de espera.

El editor permite agregar y eliminar atenciones y deshacer o rehacer acciones.
La simulación registra las atenciones en el historial de cada mascota y genera
un reporte de la jornada.

## Requisitos

- Node.js instalado.
- Acceso a una terminal como PowerShell o CMD.

## Cómo ejecutarlo

Desde la raíz del proyecto, ejecuta los comandos de Node.js que quieras usar:

```powershell
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editor.js
node pruebas/error_recepcion.js
node src/RegistroClinico.js
node src/simulacion.js
```

`pruebas/` contiene ejercicios y pruebas para nodos, listas, colas, el editor y
la corrección de un registro equivocado. `src/RegistroClinico.js` muestra
ejemplos de historiales clínicos. Para ejecutar la simulación de recepción:

```powershell
node src/simulacion.js
```

La simulación utiliza un consultorio, atenciones de 20 minutos y turnos de
ejemplo definidos en `src/simulacion.js`. Registra primero las llegadas que ya
ocurrieron, prioriza urgencias y conserva FIFO dentro de cada tipo. Al final
muestra el orden de atención, las horas, las esperas, promedios y el historial
actualizado de las mascotas.

## Estructuras contenidas

- `Nodo`: representa un elemento de la lista; almacena `data` y una referencia
  `next` al siguiente nodo.
- `ListaEnlazada`: administra los nodos mediante `head`, `tail` y `length`.
  Permite agregar al inicio o al final, eliminar el primer o último nodo,
  recorrer la lista, convertirla en arreglo, buscar, verificar si está vacía,
  consultar su longitud e insertar después de un nodo.
- `Cola`: cola enlazada FIFO, usada para administrar turnos.
- `Pila`: pila LIFO que respalda el historial de acciones del editor.
- `Recepcion`: mantiene colas separadas para turnos urgentes y generales.
- `Editor`: administra atenciones y permite deshacer y rehacer acciones.
- `ClinicalRegistry` (`RegistroClinico.js`): relaciona mascotas con sus
  historiales clínicos usando un `Map` y listas enlazadas.
- Arreglos: se utilizan para ordenar los turnos de entrada y generar el horario
  y los reportes de la simulación.

## Ejercicios documentados

La bitácora contiene:

- El estado inicial y el rompimiento de enlaces.
- Las listas vacías y con uno o dos nodos.
- Los casos de eliminación de cabeza, nodo intermedio y cola.
- La complejidad temporal y espacial de las operaciones.
- Una tabla comparativa entre una lista enlazada y un arreglo.
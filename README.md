# Motor Patitas v1.0

## Descripción

Motor Patitas es un proyecto educativo en JavaScript que simula la recepción y
la atención de mascotas en una clínica. Integra historiales clínicos, turnos
generales y urgentes, un editor con deshacer y rehacer, y un catálogo jerárquico
de servicios.

## Requisitos

- Node.js 18 o posterior.
- No requiere dependencias externas.

## Ejecutar la demostración

Desde la carpeta raíz del proyecto:

```powershell
node demostracion.js
```

La demostración presenta, en orden:

1. El catálogo de servicios y su jerarquía.
2. La simulación de una mañana con urgencias y turnos generales.
3. La corrección de una atención con deshacer y rehacer.
4. Los historiales clínicos finales.
5. La búsqueda de un servicio, su ruta y el precio del paquete con descuento.

## Ejecutar las pruebas

```powershell
node pruebas/completas.js
```

Cada caso muestra `OK` o `FALLA`. Si alguna verificación falla, el proceso
termina con un código de error. La suite cubre casos normales y de borde para
las estructuras y los componentes principales del dominio.

También se pueden ejecutar las pruebas específicas:

```powershell
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/editorClinico.js
node pruebas/correccionRecepcion.js
```

## Organización

```text
demostracion.js
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    EditorClinico.js
    catalogo.js
    busquedaCatalogo.js
    simulacion.js
    reporte.js
pruebas/
  completas.js
  nodos.js
  lista.js
  cola.js
  editorClinico.js
  correccionRecepcion.js
```

## Estructuras y uso en Patitas

- **Nodo:** contiene un dato y la referencia al nodo siguiente.
- **Lista simplemente enlazada:** conserva las atenciones de cada mascota en
  orden; mantiene referencias al primero y al último y un contador de longitud.
- **Cola enlazada (PEPS: primero en entrar, primero en salir):** conserva el
  orden de llegada de los turnos generales y urgentes. Recepción prioriza las
  urgencias y mantiene el orden dentro de cada cola.
- **Pila (UEPS: último en entrar, primero en salir):** guarda las acciones del
  editor para deshacerlas y rehacerlas.
- **Mapa (`Map`):** asocia el nombre de una mascota con su historial.
- **Árbol de categorías:** organiza el catálogo de servicios; se recorre para
  listar, buscar, contar, calcular precios y filtrar por rango.
- **Arreglos:** guardan las llegadas y los resultados de la simulación.

## Operaciones y complejidad

`n` representa la cantidad de elementos; en el catálogo, la cantidad de nodos o
servicios recorridos. `h` representa la profundidad del árbol.

| Estructura | Operaciones principales | Tiempo | Memoria auxiliar |
|---|---|---:|---:|
| `Nodo` | Leer o actualizar el dato y el enlace | O(1) | O(1) |
| `ListaEnlazada` | Agregar al inicio o al final, eliminar el primero, consultar tamaño o verificar si está vacía | O(1) | O(1) |
| `ListaEnlazada` | Buscar, recorrer, sumar costos, insertar después de un criterio, eliminar el último o eliminar por criterio | O(n) | O(1), versión iterativa |
| `ListaEnlazada` | Convertir a arreglo o imprimir al revés con arreglo auxiliar | O(n) | O(n) |
| `ListaEnlazada` | Variantes recursivas de tamaño, costo, búsqueda o impresión inversa | O(n) | O(n) en la pila de llamadas |
| `Cola` enlazada | Encolar, desencolar, ver el frente o consultar el tamaño | O(1) | O(1) por operación |
| `Pila` | Apilar, desapilar o ver el tope | O(1) amortizado para apilar/desapilar; O(1) para ver el tope | O(1) auxiliar por operación |
| `Pila` | Vaciar `n` elementos | O(n) | O(1) auxiliar |
| `Map` de historiales | Consultar o registrar una mascota por clave, en promedio | O(1) | O(1) auxiliar |
| `Map` de historiales | Enumerar mascotas | O(n) | O(n) para el arreglo de nombres |
| `RegistroClinico` | Obtener un historial o agregar una atención al final | O(1) promedio | O(1) auxiliar |
| `RegistroClinico` | Buscar o eliminar una atención por criterio | O(n) | O(1), versión iterativa |
| `Recepcion` | Registrar una llegada o seleccionar el siguiente turno | O(1) | O(1) por operación |
| `EditorClinico` | Registrar una acción, deshacerla o rehacerla, más la operación del historial | O(1) en la pila; hasta O(n) al buscar una atención | O(1) auxiliar, sin contar el historial |
| `Set` | Agregar, consultar o evitar mascotas duplicadas, en promedio | O(1) | O(1) auxiliar |
| Árbol de categorías | Buscar, listar, contar, sumar precios, filtrar rangos o calcular profundidad | O(n) | O(h) en la pila; hasta O(n) para resultados |
| Arreglos de simulación | Acceder por índice o agregar al final, amortizado | O(1) | O(1) auxiliar |
| Arreglos de simulación | Ordenar turnos; recorrer y generar el horario | O(n log n); O(n) | O(n) para turnos y resultados |

El tamaño de la lista enlazada se obtiene de un contador mantenido al insertar o
eliminar. Las operaciones oficiales de recorrido y búsqueda son iterativas; se
conservan variantes recursivas como ejemplos, aunque requieren O(n) de memoria
en la pila de llamadas. La impresión inversa usa un arreglo auxiliar para no
depender del límite de recursión del motor.

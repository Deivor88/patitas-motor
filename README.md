# Patitas Motor

## Descripción

Patitas Motor es un proyecto práctico en JavaScript para aprender estructuras
de datos mediante la implementación de una lista simplemente enlazada aplicada
a un registro clínico de mascotas.

El proyecto permite crear nodos, enlazarlos, recorrerlos, agregar y eliminar
elementos, buscar registros e insertar datos después de un nodo determinado.
También incluye ejercicios y pruebas para visualizar el funcionamiento de la
estructura y su complejidad.

## Requisitos

- Node.js instalado.
- Acceso a una terminal como PowerShell o CMD.

## Cómo ejecutarlo

Desde la raíz del proyecto, ejecutar los siguientes archivos:

```powershell
node pruebas/nodos.js
node pruebas/lista.js
node src/RegistroClinico.js
```

El primer comando muestra los nodos y el costo total del ejercicio inicial.
El segundo ejecuta las pruebas de la lista enlazada.
El tercero crea el registro clínico y muestra las mascotas registradas y el
historial de Lola.

## Estructuras contenidas

- `Nodo`: representa un elemento de la lista; almacena `data` y una referencia
  `next` al siguiente nodo.
- `ListaEnlazada`: administra los nodos mediante `head`, `tail` y `length`.
  Permite agregar al inicio o al final, eliminar el primer o último nodo,
  recorrer la lista, convertirla en arreglo, buscar, verificar si está vacía,
  consultar su longitud e insertar después de un nodo.
- `ClinicalRegistry` o `RegistroClinico`: usa una `ListaEnlazada` para guardar
  el historial médico de cada mascota.

## Ejercicios documentados

La bitácora contiene:

- El estado inicial y el rompimiento de enlaces.
- Las listas vacías y con uno o dos nodos.
- Los casos de eliminación de cabeza, nodo intermedio y cola.
- La complejidad temporal y espacial de las operaciones.
- Una tabla comparativa entre una lista enlazada y un arreglo.
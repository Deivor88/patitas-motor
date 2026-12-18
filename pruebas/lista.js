const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

function afirmar(condicion, mensaje) {
    if (!condicion) {
        throw new Error(mensaje);
    }
}

function verificarEstado(lista, cabezaEsperada, colaEsperada, longitudEsperada, paso) {
    afirmar(
        JSON.stringify(lista.cabeza ? lista.cabeza.dato : null) === JSON.stringify(cabezaEsperada),
        `[${paso}] la cabeza no coincide`
    );
    afirmar(
        JSON.stringify(lista.colaFinal ? lista.colaFinal.dato : null) === JSON.stringify(colaEsperada),
        `[${paso}] la cola no coincide`
    );
    afirmar(lista.longitud === longitudEsperada, `[${paso}] la longitud no coincide`);

    let cantidad = 0;
    let nodoActual = lista.cabeza;
    let ultimoNodo = null;
    while (nodoActual !== null) {
        cantidad += 1;
        ultimoNodo = nodoActual;
        nodoActual = nodoActual.siguiente;
    }

    afirmar(cantidad === lista.longitud, `[${paso}] el contador no coincide con los enlaces`);
    afirmar(ultimoNodo === lista.colaFinal, `[${paso}] el recorrido no termina en la cola`);
    afirmar(lista.estaVacia() === (longitudEsperada === 0), `[${paso}] el estado de vacío es incorrecto`);
}

function probarExtremos() {
    const lista = new ListaEnlazada();
    verificarEstado(lista, null, null, 0, "lista vacía");
    afirmar(lista.eliminarPrimero() === null, "eliminar el primero de una lista vacía debe devolver nulo");
    afirmar(lista.eliminarUltimo() === null, "eliminar el último de una lista vacía debe devolver nulo");

    lista.agregarAlFinal("A");
    verificarEstado(lista, "A", "A", 1, "un elemento");
    lista.agregarAlFinal("B");
    verificarEstado(lista, "A", "B", 2, "dos elementos");
    afirmar(lista.eliminarUltimo() === "B", "debe eliminarse el elemento final");
    verificarEstado(lista, "A", "A", 1, "después de eliminar el final");
    afirmar(lista.eliminarPrimero() === "A", "debe eliminarse el primer elemento");
    verificarEstado(lista, null, null, 0, "después de eliminar el único elemento");
    lista.agregarAlInicio("C");
    verificarEstado(lista, "C", "C", 1, "agregar al inicio de una lista vacía");
}

function probarBusqueda() {
    const lista = new ListaEnlazada();
    afirmar(lista.buscar(() => true) === null, "buscar en una lista vacía debe devolver nulo");
    lista.agregarAlFinal({ fecha: "02/02", motivo: "vacuna" });
    lista.agregarAlFinal({ fecha: "15/03", motivo: "control de peso" });
    afirmar(lista.buscar((atencion) => atencion.motivo === "vacuna").fecha === "02/02", "no se encontró la atención");
    afirmar(lista.buscar((atencion) => atencion.motivo === "cirugía") === null, "una búsqueda fallida debe devolver nulo");
}

function probarInsercionPosterior() {
    const lista = new ListaEnlazada();
    afirmar(
        lista.insertarDespues((atencion) => atencion.fecha === "02/02", { fecha: "10/02" }) === false,
        "no se debe insertar si el criterio no aparece"
    );
    lista.agregarAlFinal({ fecha: "02/02" });
    lista.agregarAlFinal({ fecha: "20/05" });
    afirmar(
        lista.insertarDespues((atencion) => atencion.fecha === "02/02", { fecha: "15/03" }),
        "debe insertarse después del nodo coincidente"
    );
    afirmar(lista.cabeza.siguiente.dato.fecha === "15/03", "el nodo intermedio quedó en una posición incorrecta");
    afirmar(
        lista.insertarDespues((atencion) => atencion.fecha === "20/05", { fecha: "30/06" }),
        "debe permitirse insertar después de la cola"
    );
    verificarEstado(lista, lista.cabeza.dato, { fecha: "30/06" }, 4, "inserciones posteriores");
}

function probarEliminacionPorCriterio() {
    const lista = new ListaEnlazada();
    afirmar(lista.eliminar(() => true) === null, "eliminar de una lista vacía debe devolver nulo");
    lista.agregarAlFinal({ id: 1 });
    lista.agregarAlFinal({ id: 2 });
    lista.agregarAlFinal({ id: 3 });

    afirmar(lista.eliminar((atencion) => atencion.id === 2).id === 2, "debe eliminarse el nodo intermedio");
    verificarEstado(lista, { id: 1 }, { id: 3 }, 2, "eliminación intermedia");
    afirmar(lista.eliminar((atencion) => atencion.id === 3).id === 3, "debe eliminarse la cola");
    verificarEstado(lista, { id: 1 }, { id: 1 }, 1, "eliminación de cola");
    afirmar(lista.eliminar((atencion) => atencion.id === 1).id === 1, "debe eliminarse el único nodo");
    verificarEstado(lista, null, null, 0, "eliminación del último nodo");

    lista.agregarAlFinal({ id: 10 });
    lista.agregarAlFinal({ id: 20 });
    lista.agregarAlFinal({ id: 30 });
    afirmar(lista.eliminar((atencion) => atencion.id === 999) === null, "un criterio inexistente debe devolver nulo");
    verificarEstado(lista, { id: 10 }, { id: 30 }, 3, "criterio inexistente");
    afirmar(lista.eliminar((atencion) => atencion.id === 10).id === 10, "debe eliminarse la cabeza");
    verificarEstado(lista, { id: 20 }, { id: 30 }, 2, "eliminación de cabeza");
}

probarExtremos();
probarBusqueda();
probarInsercionPosterior();
probarEliminacionPorCriterio();
console.log("OK | pruebas normales y de borde de la lista enlazada");

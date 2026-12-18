const ListaEnlazada = require("../src/listaEnlazada");

function revisar(nombre, lista, esperado) {
    const actual = lista.aArreglo();
    console.log(`\n${nombre}`);
    console.log("cabeza:", lista.cabeza ? lista.cabeza.dato : null);
    console.log("cola:", lista.cola ? lista.cola.dato : null);
    console.log("tamanio:", lista.obtenerTamanio());
    console.log("orden:", actual);
    console.log("ok:", JSON.stringify(actual) === JSON.stringify(esperado));
}

const l1 = new ListaEnlazada();
l1.agregarAlFinal("A");
revisar("1. Final en vacía", l1, ["A"]);

const l2 = new ListaEnlazada();
l2.agregarAlInicio("A");
revisar("2. Inicio en vacía", l2, ["A"]);

const l3 = new ListaEnlazada();
l3.agregarAlFinal("A");
l3.agregarAlFinal("B");
revisar("3. Final con 1 nodo", l3, ["A", "B"]);

const l4 = new ListaEnlazada();
l4.agregarAlFinal("A");
l4.agregarAlInicio("B");
revisar("4. Inicio con 1 nodo", l4, ["B", "A"]);

const l5 = new ListaEnlazada();
l5.agregarAlFinal("A");
l5.agregarAlFinal("B");
l5.agregarAlFinal("C");
revisar("5. Final con varios", l5, ["A", "B", "C"]);

const l6 = new ListaEnlazada();
l6.agregarAlFinal("A");
l6.agregarAlFinal("B");
l6.agregarAlInicio("C");
revisar("6. Inicio con varios", l6, ["C", "A", "B"]);

console.log("\nRecorrer con callback:");
l6.recorrer((dato) => console.log("-", dato));
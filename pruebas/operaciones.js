const ListaEnlazada = require("../src/listaEnlazada");

function estado(titulo, lista) {
  console.log(`\n=== ${titulo} ===`);
  console.log("orden  :", lista.aArreglo());
  console.log("cabeza :", lista.cabeza ? lista.cabeza.dato : null);
  console.log("cola   :", lista.cola ? lista.cola.dato : null);
  console.log("cola.sg:", lista.cola ? lista.cola.siguiente : null);
  console.log("tamanio:", lista.obtenerTamanio());
}

const vacia = new ListaEnlazada();
console.log("Eliminado en vacía:", vacia.eliminar((d) => d === "A"));
estado("Lista vacía tras eliminar", vacia);

const uno = new ListaEnlazada();
uno.agregarAlFinal("A");
console.log("Eliminado único:", uno.eliminar((d) => d === "A"));
estado("Único nodo eliminado", uno);

const l = new ListaEnlazada();
l.agregarAlFinal("A");
l.agregarAlFinal("B");
l.agregarAlFinal("C");
console.log("Eliminada cabeza:", l.eliminar((d) => d === "A"));
estado("Después de eliminar cabeza", l);

console.log("Eliminado medio:", l.eliminar((d) => d === "B"));
estado("Después de eliminar intermedio", l);

l.agregarAlFinal("D");
console.log("Eliminada cola:", l.eliminar((d) => d === "D"));
estado("Después de eliminar cola", l);

console.log("Eliminado inexistente:", l.eliminar((d) => d === "Z"));
estado("Después de eliminar inexistente", l);

console.log("Insertar tras cola:", l.insertarDespuesDe((d) => d === "C", "E"));
estado("Después de insertar tras cola", l);

console.log("Buscar C:", l.buscar((d) => d === "C"));
console.log("Buscar X:", l.buscar((d) => d === "X"));
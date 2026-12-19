const ListaEnlazada = require("../src/estructuras/listaEnlazada");
const Cola = require("../src/estructuras/Cola");
const Pila = require("../src/estructuras/Pila");
const RegistroClinico = require("../src/dominio/RegistroClinico");
const Recepcion = require("../src/dominio/Recepcion");
const Editor = require("../src/dominio/Editor");
const { catalogo, contarServicios, rutaDeServicio, precioPaquete } = require("../src/dominio/catalogo");

function check(nombre, ok) {
  console.log(`[${ok ? "OK" : "FALLA"}] ${nombre}`);
}

// ListaEnlazada
const lista = new ListaEnlazada();
check("ListaEnlazada borde: eliminar en vacía devuelve null", lista.eliminar((d) => d === "A") === null);
lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
check("ListaEnlazada normal: buscar y tamanio", lista.buscar((d) => d === "B") === "B" && lista.obtenerTamanio() === 2);

// Cola
const cola = new Cola();
check("Cola borde: desencolar vacía devuelve null", cola.desencolar() === null);
cola.encolar("Lola");
cola.encolar("Toby");
check("Cola normal: orden FIFO", cola.desencolar() === "Lola" && cola.verFrente() === "Toby");

// Pila
const pila = new Pila();
check("Pila borde: desapilar vacía devuelve null", pila.desapilar() === null);
pila.apilar("A");
pila.apilar("B");
check("Pila normal: orden LIFO", pila.desapilar() === "B" && pila.verTope() === "A");

// Recepcion
const recepcion = new Recepcion();
check("Recepcion borde: sala vacía devuelve null", recepcion.llamarSiguiente() === null);
recepcion.registrarLlegada({ mascota: "Max", tipo: "General" });
recepcion.registrarLlegada({ mascota: "Luna", tipo: "Urgencia" });
check("Recepcion normal: urgencia pasa primero", recepcion.llamarSiguiente().mascota === "Luna");

// Editor / RegistroClinico
const registro = new RegistroClinico();
const editor = new Editor(registro);
check("Editor borde: deshacer vacío devuelve false", editor.deshacer() === false);
editor.agregar("Lola", { motivo: "Vacuna", costo: 85000 });
editor.deshacer();
check("Editor normal: deshacer revierte agregar", registro.historiales.get("Lola").obtenerTamanio() === 0);

// Catálogo recursivo
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
check("Catalogo borde: servicio inexistente devuelve null", rutaDeServicio(catalogo, "Peluquería") === null);
check("Catalogo normal: paquete Cirugías y total", precioPaquete(cirugias) === 702000 && contarServicios(catalogo) >= 9);
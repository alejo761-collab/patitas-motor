const Pila = require("../estructuras/Pila");
const ListaEnlazada = require("../estructuras/listaEnlazada");

class Editor {
  constructor(registro) {
    this.registro = registro;
    this.pilaDeshacer = new Pila();
    this.pilaRehacer = new Pila();
  }

  agregar(mascota, atencion) {
    this.registro.registrarAtencion(mascota, atencion);
    this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion });
    this.pilaRehacer = new Pila();
  }

  eliminar(mascota, condicion) {
    const historial = this.registro.historiales.get(mascota);
    if (!historial) {
      return null;
    }

    const eliminada = historial.eliminar(condicion);
    if (eliminada === null) {
      return null;
    }

    this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion: eliminada });
    this.pilaRehacer = new Pila();
    return eliminada;
  }

  deshacer() {
    if (this.pilaDeshacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaDeshacer.desapilar();
    const historial = this.registro.historiales.get(accion.mascota);

    if (accion.tipo === "agregar") {
      historial.eliminar((a) => a === accion.atencion);
    } else if (accion.tipo === "eliminar") {
      if (!historial) {
        const nueva = new ListaEnlazada();
        nueva.agregarAlFinal(accion.atencion);
        this.registro.historiales.set(accion.mascota, nueva);
      } else {
        historial.agregarAlFinal(accion.atencion);
      }
    }

    this.pilaRehacer.apilar(accion);
    return true;
  }

  rehacer() {
    if (this.pilaRehacer.estaVacia()) {
      return false;
    }

    const accion = this.pilaRehacer.desapilar();
    const historial = this.registro.historiales.get(accion.mascota);

    if (accion.tipo === "agregar") {
      this.registro.registrarAtencion(accion.mascota, accion.atencion);
    } else if (accion.tipo === "eliminar") {
      if (historial) {
        historial.eliminar((a) => a === accion.atencion);
      }
    }

    this.pilaDeshacer.apilar(accion);
    return true;
  }
}

module.exports = Editor;
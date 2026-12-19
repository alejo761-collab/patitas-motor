const listaEnlazada = require("../estructuras/listaEnlazada")

class RegistroClinico {
    constructor(){
        this.historiales = new Map()
    }
registrarAtencion(mascota, atencion) {
    if (!this.historiales.has(mascota)) {
      this.historiales.set(mascota, new listaEnlazada());
    }

    const historial = this.historiales.get(mascota);
    historial.agregarAlFinal(atencion);
  }
}

module.exports = RegistroClinico;
const ListaEnlazada = require("../src/listaEnlazada");
const RegistroClinico = require("../src/RegistroClinico");

const registro = new RegistroClinico();

registro.registrarAtencion("Lola (gata)", {
  fecha: "02/02",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "15/03",
  motivo: "Control de peso",
  veterinario: "Dr. Gómez",
  costo: 40000,
});
registro.registrarAtencion("Lola (gata)", {
  fecha: "20/05",
  motivo: "Limpieza dental",
  veterinario: "Dra. Ríos",
  costo: 150000,
});

registro.registrarAtencion("Toby (perro)", {
  fecha: "10/01",
  motivo: "Consulta por cojera",
  veterinario: "Dr. Gómez",
  costo: 60000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "12/01",
  motivo: "Radiografía de pata",
  veterinario: "Dr. Gómez",
  costo: 120000,
});
registro.registrarAtencion("Toby (perro)", {
  fecha: "05/04",
  motivo: "Vacunación anual",
  veterinario: "Dra. Ríos",
  costo: 85000,
});

registro.registrarAtencion("Mía (gata)", {
  fecha: "18/02",
  motivo: "Esterilización",
  veterinario: "Dra. Ríos",
  costo: 280000,
});
registro.registrarAtencion("Mía (gata)", {
  fecha: "25/02",
  motivo: "Control posquirúrgico",
  veterinario: "Dra. Ríos",
  costo: 0,
});

// 1. Comparar versiones iterativas vs recursivas
for (const [mascota, historial] of registro.historiales) {
  let costoIterativo = 0;
  historial.recorrer((a) => {
    costoIterativo += a.costo;
  });

  const esVacuna = (a) => a.motivo.toLowerCase().includes("vacunación");
  const vacIterativa = historial.buscar(esVacuna);
  const vacRecursiva = historial.buscarRecursivo(esVacuna);

  console.log(`\n=== ${mascota} ===`);
  console.log("Tamaño (iterativo / recursivo):", historial.obtenerTamanio(), "/", historial.tamanioRecursivo());
  console.log("Costo  (iterativo / recursivo):", costoIterativo, "/", historial.costoTotalRecursivo());
  console.log(
    "Vacuna (iterativa / recursiva):",
    vacIterativa ? vacIterativa.fecha : "sin registro",
    "/",
    vacRecursiva ? vacRecursiva.fecha : "sin registro"
  );
  console.log("Historial al revés:");
  historial.imprimirAlReves();
}

// 2. Prueba con 100.000 nodos
const grande = new ListaEnlazada();
for (let i = 0; i < 100000; i++) {
  grande.agregarAlFinal({ fecha: "01/01", motivo: `Atención ${i}`, veterinario: "Dr. Gómez", costo: 1000 });
}

console.log("\n=== Prueba con 100.000 nodos ===");
console.log("Tamaño iterativo:", grande.obtenerTamanio());
try {
  console.log("Tamaño recursivo:", grande.tamanioRecursivo());
} catch (error) {
  console.log("Error en tamanioRecursivo():", error.name, "-", error.message);
}
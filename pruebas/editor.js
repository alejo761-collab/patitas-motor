const RegistroClinico = require("../src/RegistroClinico");
const Editor = require("../src/Editor");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = { fecha: "01/06", motivo: "Vacuna A", veterinario: "Dra. Ríos", costo: 85000 };
const B = { fecha: "02/06", motivo: "Control B", veterinario: "Dr. Gómez", costo: 40000 };
const C = { fecha: "03/06", motivo: "Limpieza C", veterinario: "Dra. Ríos", costo: 150000 };

function mostrar(paso) {
  const historial = registro.historiales.get("Lola");
  const motivos = historial ? historial.aArreglo().map((a) => a.motivo) : [];
  console.log(`\n=== ${paso} ===`);
  console.log("Historial   :", motivos);
  console.log("pilaDeshacer:", editor.pilaDeshacer.tamanio());
  console.log("pilaRehacer :", editor.pilaRehacer.tamanio());
}

editor.agregar("Lola", A);
mostrar("1. agregar A");

editor.agregar("Lola", B);
mostrar("2. agregar B");

editor.eliminar("Lola", (a) => a.motivo === "Vacuna A");
mostrar("3. eliminar A");

editor.deshacer();
mostrar("4. deshacer");

editor.deshacer();
mostrar("5. deshacer");

editor.rehacer();
mostrar("6. rehacer");

editor.agregar("Lola", C);
mostrar("7. agregar C");

console.log("\nResultado último rehacer:", editor.rehacer());
mostrar("8. rehacer (no debe hacer nada)");

// Prueba de seguridad con pilas vacías
const editorVacio = new Editor(new RegistroClinico());
console.log("\nDeshacer en vacío:", editorVacio.deshacer());
console.log("Rehacer en vacío :", editorVacio.rehacer());
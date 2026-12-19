const RegistroClinico = require("./src/dominio/RegistroClinico");
const Recepcion = require("./src/dominio/Recepcion");
const Editor = require("./src/dominio/Editor");
const {
  catalogo,
  listarCatalogo,
  contarServicios,
  profundidad,
  rutaDeServicio,
  precioPaquete,
} = require("./src/dominio/catalogo");

function aMinutos(hora) {
  const [h, m] = hora.split(":").map(Number);
  return h * 60 + m;
}

function aHora(minutos) {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${h}:${String(m).padStart(2, "0")}`;
}

console.log("=== PATITAS MOTOR v1.0 ===\n");

// 1. Catálogo de servicios
console.log("1. CATÁLOGO DE SERVICIOS");
listarCatalogo(catalogo);
console.log(`Total de servicios: ${contarServicios(catalogo)} | Profundidad: ${profundidad(catalogo)}\n`);

// 2. Simulación de la mañana con urgencias
console.log("2. SIMULACIÓN DE LA MAÑANA");
const llegadas = [
  { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
  { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
  { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
  { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
  { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
  { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
  { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
].map((t) => ({ ...t, llegadaMin: aMinutos(t.hora) }));

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
const DURACION = 20;

let i = 0;
let libreEn = 0;

while (i < llegadas.length || recepcion.hayEsperando()) {
  if (!recepcion.hayEsperando() && i < llegadas.length && libreEn < llegadas[i].llegadaMin) {
    libreEn = llegadas[i].llegadaMin;
  }
  while (i < llegadas.length && llegadas[i].llegadaMin <= libreEn) {
    recepcion.registrarLlegada(llegadas[i]);
    i++;
  }
  const turno = recepcion.llamarSiguiente();
  if (turno !== null) {
    const inicio = Math.max(libreEn, turno.llegadaMin);
    const espera = inicio - turno.llegadaMin;
    libreEn = inicio + DURACION;

    editor.agregar(turno.mascota, {
      fecha: "Sábado",
      hora: aHora(inicio),
      motivo: turno.motivo,
      veterinario: turno.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
      costo: turno.tipo === "Urgencia" ? 90000 : 45000,
    });

    console.log(`- ${turno.mascota} (${turno.tipo}) | Llegada: ${turno.hora} | Atención: ${aHora(inicio)} | Espera: ${espera} min`);
  }
}

// 3. Corrección con deshacer y rehacer
console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");
editor.agregar("Toby", { fecha: "Sábado", hora: "10:20", motivo: "Revisión extra", veterinario: "Dr. Gómez", costo: 40000 });
console.log("- Tras error en Toby -> atenciones:", registro.historiales.get("Toby").obtenerTamanio());
editor.deshacer();
console.log("- Tras deshacer()    -> atenciones:", registro.historiales.get("Toby").obtenerTamanio());
editor.rehacer();
console.log("- Tras rehacer()     -> atenciones:", registro.historiales.get("Toby").obtenerTamanio());
editor.deshacer();
console.log("- Deshacer final     -> atenciones:", registro.historiales.get("Toby").obtenerTamanio());

// 4. Historiales finales
console.log("\n4. HISTORIALES FINALES");
for (const [mascota, historial] of registro.historiales) {
  const detalle = historial.aArreglo().map((a) => `${a.hora} - ${a.motivo}`).join(" | ");
  console.log(`- ${mascota} (${historial.obtenerTamanio()}): ${detalle}`);
}

// 5. Búsqueda de servicio, ruta y precio de paquete
console.log("\n5. BÚSQUEDA, RUTA Y PAQUETE");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("- Ruta de 'Gata':", ruta ? ruta.join(" > ") : "No encontrado");
console.log(`- Precio paquete 'Cirugías' (10% desc.): $${precioPaquete(cirugias).toLocaleString("es-CO")}`);
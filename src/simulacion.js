const Recepcion = require("./Recepcion")
const RegistroClinico = require("./RegistroClinico");
const Editor = require("./Editor");

function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number)
    return h * 60 + m;
}

function aHora(minutos) {
    const h = Math.floor(minutos / 60);
    const m = minutos % 60;
    return ` ${h}:${String(m).padStart(2, "0")}`;

}
const llegadas = [
    { hora: "8:00", mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { hora: "8:05", mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { hora: "8:10", mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { hora: "8:20", mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { hora: "8:25", mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { hora: "8:40", mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { hora: "9:00", mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" },
].map((t) => ({ ...t, llegadaMin: aMinutos(t.hora) }));

const DURACION = 20;
const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);
console.log("=== Verificación inicial ===");
if (recepcion.llamarSiguiente() === null) {
    console.log("Sala vacía: no hay mascotas esperando (sin errores).");
}

let indiceLlegada = 0;
let consultorioLibreEn = 0;

let sumaEsperaUrg = 0;
let cantUrg = 0;
let sumaEsperaGen = 0;
let cantGen = 0;

console.log("=== Simulación de atención (sábado) ===");

while (indiceLlegada < llegadas.length || recepcion.hayEsperando()) {

    if (!recepcion.hayEsperando() && indiceLlegada < llegadas.length) {

        if (consultorioLibreEn < llegadas[indiceLlegada].llegadaMin) {
            consultorioLibreEn = llegadas[indiceLlegada].llegadaMin;
        }
    }

    while (
        indiceLlegada < llegadas.length &&
        llegadas[indiceLlegada].llegadaMin <= consultorioLibreEn
    ) {
        recepcion.registrarLlegada(llegadas[indiceLlegada]);
        indiceLlegada++;
    }
    const turno = recepcion.llamarSiguiente();
    if (turno !== null) {
        const inicioAtencion = Math.max(consultorioLibreEn, turno.llegadaMin);
        const espera = inicioAtencion - turno.llegadaMin;
        consultorioLibreEn = inicioAtencion + DURACION;

        if (turno.tipo === "Urgencia") {
            sumaEsperaUrg += espera;
            cantUrg++;
        } else {
            sumaEsperaGen += espera;
            cantGen++;
        }
        const atencion = {
            fecha: "Sábado",
            hora: aHora(inicioAtencion),
            tipo: turno.tipo,
            motivo: turno.motivo,
            veterinario: turno.tipo === "Urgencia" ? "Dra. Ríos" : "Dr. Gómez",
            costo: turno.tipo === "Urgencia" ? 90000 : 45000,
        };

        if (turno.mascota === "Kira") {
            console.log(
                `\n[Error] La recepcionista registró "${atencion.motivo}" en Toby por equivocación.`
            );
            editor.agregar("Toby", atencion);
            console.log("[Corrección] Ejecutando deshacer()...");
            editor.deshacer();
            console.log(`[Correcto] Registrando "${atencion.motivo}" en Kira.\n`);
            editor.agregar("Kira", atencion);
        } else {
            editor.agregar(turno.mascota, atencion);
        }
        console.log(
            `${turno.mascota} (${turno.tipo}) | Llegada: ${turno.hora} | Atención: ${aHora(inicioAtencion)} | Espera: ${espera} min`
        );
    }
}

console.log("\n=== Promedios de espera ===");
console.log(`Urgencias: ${(sumaEsperaUrg / cantUrg).toFixed(2)} min`);
console.log(`Generales: ${(sumaEsperaGen / cantGen).toFixed(2)} min`);

console.log("\n=== Historiales clínicos actualizados ===");
for (const [mascota, historial] of registro.historiales) {
  const motivos = historial.aArreglo().map((a) => `${a.hora} - ${a.motivo}`);
  console.log(`${mascota} (${historial.obtenerTamanio()}): ${motivos.join(" | ")}`);
}

console.log("\n=== Verificación final ===");
if (recepcion.llamarSiguiente() === null) {
  console.log("Sala vacía al terminar la jornada: sistema estable (sin errores).");
}


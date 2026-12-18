const Recepcion = require("./Recepcion")

function aMinutos(hora){
    const [h, m] = hora.split(":").map(Number)
    return h * 60 + m;
}

function aHora(minutos){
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

let indiceLlegada = 0;
let consultorioLibreEn = 0;

let sumaEsperaUrg = 0;
let cantUrg = 0;
let sumaEsperaGen = 0;
let cantGen = 0;

console.log("=== Simulación de atención (sábado) ===");

while(indiceLlegada < llegadas.length || recepcion.hayEsperando()){

    if(!recepcion.hayEsperando() && indiceLlegada < llegadas.length){

        if(consultorioLibreEn < llegadas[indiceLlegada].llegadaMin){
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

    console.log(
      `${turno.mascota} (${turno.tipo}) | Llegada: ${turno.hora} | Atención: ${aHora(inicioAtencion)} | Espera: ${espera} min`
    );
  }
}

console.log("\n=== Promedios de espera ===");
console.log(`Urgencias: ${(sumaEsperaUrg / cantUrg).toFixed(2)} min`);
console.log(`Generales: ${(sumaEsperaGen / cantGen).toFixed(2)} min`);


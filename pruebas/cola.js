const Cola = require("../src/Cola");

const cola = new Cola();

console.log("Desencolar en vacía:", cola.desencolar());
console.log("frente:", cola.frente, "final:", cola.final, "tamanio:", cola.tamanio());

const turnos = [
    { mascota: "Lola", tutor: "Ana", horaLlegada: "08:00", motivo: "Vacunación" },
    { mascota: "Toby", tutor: "Carlos", horaLlegada: "08:10", motivo: "Cojera" },
    { mascota: "Mía", tutor: "Laura", horaLlegada: "08:20", motivo: "Control" },
    { mascota: "Max", tutor: "Pedro", horaLlegada: "08:30", motivo: "Baño" },
    { mascota: "Luna", tutor: "Sofía", horaLlegada: "08:40", motivo: "Limpieza dental" },
];

for (const turno of turnos) {
    cola.encolar(turno);
}

console.log("\n=== Turnos en la fila ===");
console.log("Siguiente (verFrente):", cola.verFrente().mascota);
console.log("En espera (tamanio):", cola.tamanio());

console.log("\n=== Atendiendo en orden ===");
while (!cola.estaVacia()) {
    const atendido = cola.desencolar();
    console.log(`Atendido: ${atendido.mascota} (${atendido.horaLlegada}) - ${atendido.motivo}`);
}

console.log("\nEstado al quedar vacía:");
console.log("frente:", cola.frente, "final:", cola.final, "tamanio:", cola.tamanio());

const N = 100000;
console.log(`\n=== Prueba de rendimiento (${N} turnos) ===`);

const colaPerf = new Cola();
console.time("Cola (nodos) - encolar y desencolar");
for (let i = 0; i < N; i++) {
    colaPerf.encolar({ mascota: `M${i}`, tutor: "T", horaLlegada: "09:00", motivo: "Control" });
}
for (let i = 0; i < N; i++) {
    colaPerf.desencolar();
}
console.timeEnd("Cola (nodos) - encolar y desencolar");

const arregloPerf = [];
console.time("Arreglo (push + shift) - encolar y desencolar");
for (let i = 0; i < N; i++) {
    arregloPerf.push({ mascota: `M${i}`, tutor: "T", horaLlegada: "09:00", motivo: "Control" });
}
for (let i = 0; i < N; i++) {
    arregloPerf.shift();
}
console.timeEnd("Arreglo (push + shift) - encolar y desencolar");
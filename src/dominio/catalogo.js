const catalogo = {
  nombre: "Patitas",
  servicios: [],
  subcategorias: [
    {
      nombre: "Consultas",
      servicios: [
        { nombre: "Consulta general", precio: 60000 },
        { nombre: "Consulta a domicilio", precio: 90000 },
      ],
      subcategorias: [
        {
          nombre: "Especializada",
          servicios: [
            { nombre: "Dermatología", precio: 110000 },
            { nombre: "Cardiología", precio: 130000 },
          ],
          subcategorias: [
            {
              nombre: "Oftalmología",
              servicios: [{ nombre: "Examen ocular", precio: 120000 }],
              subcategorias: [],
            },
          ],
        },
      ],
    },
    {
      nombre: "Cirugías",
      servicios: [],
      subcategorias: [
        {
          nombre: "Esterilización",
          servicios: [
            { nombre: "Gata", precio: 280000 },
            { nombre: "Perra", precio: 350000 },
          ],
          subcategorias: [],
        },
        {
          nombre: "Limpieza dental",
          servicios: [{ nombre: "Con anestesia", precio: 150000 }],
          subcategorias: [],
        },
      ],
    },
    {
      nombre: "Vacunas",
      servicios: [
        { nombre: "Rabia", precio: 45000 },
        { nombre: "Triple felina", precio: 85000 },
      ],
      subcategorias: [],
    },
  ],
};

function contarServicios(categoria) {
  let total = categoria.servicios.length;
  for (const sub of categoria.subcategorias) {
    total += contarServicios(sub);
  }
  return total;
}

function listarCatalogo(categoria, nivel = 0) {
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}- ${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    console.log(
      `${sangria}  * ${servicio.nombre} ($${servicio.precio.toLocaleString("es-CO")})`
    );
  }

  for (const sub of categoria.subcategorias) {
    listarCatalogo(sub, nivel + 1);
  }
}

function profundidad(categoria) {
  let maxSub = 0;
  for (const sub of categoria.subcategorias) {
    const p = profundidad(sub);
    if (p > maxSub) {
      maxSub = p;
    }
  }
  return 1 + maxSub;
}
function buscarServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return servicio;
    }
  }

  for (const sub of categoria.subcategorias) {
    const encontrado = buscarServicio(sub, nombre);
    if (encontrado !== null) {
      return encontrado; 
    }
  }

  return null;
}

function rutaDeServicio(categoria, nombre) {
  for (const servicio of categoria.servicios) {
    if (servicio.nombre === nombre) {
      return [categoria.nombre, servicio.nombre];
    }
  }

  for (const sub of categoria.subcategorias) {
    const rutaSub = rutaDeServicio(sub, nombre);
    if (rutaSub !== null) {
      return [categoria.nombre, ...rutaSub];
    }
  }

  return null;
}

function sumarPrecios(categoria) {
  let total = 0;

  for (const servicio of categoria.servicios) {
    total += servicio.precio;
  }

  for (const sub of categoria.subcategorias) {
    total += sumarPrecios(sub);
  }

  return total;
}

function precioPaquete(categoria) {
  const total = sumarPrecios(categoria);
  return total * 0.9;
}

function serviciosEnRango(categoria, min, max) {
  let resultado = [];

  for (const servicio of categoria.servicios) {
    if (servicio.precio >= min && servicio.precio <= max) {
      resultado.push(servicio);
    }
  }

  for (const sub of categoria.subcategorias) {
    const enSub = serviciosEnRango(sub, min, max);
    resultado = resultado.concat(enSub);
  }

  return resultado;
}

console.log("=== Catálogo de Patitas ===");
listarCatalogo(catalogo);
console.log("\nTotal de servicios:", contarServicios(catalogo));
console.log("Profundidad del catálogo:", profundidad(catalogo));

const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
console.log("Servicios en Cirugías:", contarServicios(cirugias));

console.log("\n=== Búsquedas recursivas ===");
console.log("buscarServicio Rabia:", buscarServicio(catalogo, "Rabia"));
console.log("buscarServicio Dermatología:", buscarServicio(catalogo, "Dermatología"));
console.log("buscarServicio Peluquería:", buscarServicio(catalogo, "Peluquería"));

console.log("\n=== Rutas ===");
console.log("rutaDeServicio Gata:", rutaDeServicio(catalogo, "Gata"));
console.log("rutaDeServicio Rabia:", rutaDeServicio(catalogo, "Rabia"));
console.log("rutaDeServicio Dermatología:", rutaDeServicio(catalogo, "Dermatología"));
console.log("rutaDeServicio Peluquería:", rutaDeServicio(catalogo, "Peluquería"));

console.log("\n=== Paquete Cirugías ===");
console.log("precioPaquete Cirugías:", precioPaquete(cirugias));

console.log("\n=== Servicios entre $80.000 y $150.000 ===");
console.log(serviciosEnRango(catalogo, 80000, 150000));


module.exports = {
  catalogo,
  contarServicios,
  listarCatalogo,
  profundidad,
  buscarServicio,
  rutaDeServicio,
  precioPaquete,
  serviciosEnRango,
};
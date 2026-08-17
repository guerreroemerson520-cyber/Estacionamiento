import {
  COLUMNAS,
  ESPACIOS_POR_COLUMNA,
  LETRA_COLUMNA,
  celdaGeografica,
} from "./geometria";

export const UMBRAL_OCUPADO_CM = 100; // distancia <= umbral => ocupado

export function calcularEstado(distanciaCm) {
  return distanciaCm <= UMBRAL_OCUPADO_CM ? "ocupado" : "libre";
}

function distanciaAleatoria(estadoDeseado) {
  if (estadoDeseado === "ocupado") {
    // 15 - 95 cm (ocupado)
    return Math.round((15 + Math.random() * 80) * 10) / 10;
  }
  // 105 - 300 cm (libre)
  return Math.round((105 + Math.random() * 195) * 10) / 10;
}

// Genera los 80 espacios iniciales (4 columnas x 20), aproximadamente
// 55% libres y 45% ocupados, evitando que todos compartan el mismo estado.
export function generarEspaciosIniciales() {
  const espacios = [];
  const ahora = Date.now();

  for (let colIdx = 0; colIdx < COLUMNAS; colIdx++) {
    for (let filaIdx = 0; filaIdx < ESPACIOS_POR_COLUMNA; filaIdx++) {
      const columna = colIdx + 1;
      const numero = filaIdx + 1;
      const letra = LETRA_COLUMNA[colIdx];
      const id = `ESP-C0${columna}-${String(numero).padStart(2, "0")}`;
      const codigo = `${letra}${String(numero).padStart(2, "0")}`;

      const estadoDeseado = Math.random() < 0.55 ? "libre" : "ocupado";
      const distanciaDetectada = distanciaAleatoria(estadoDeseado);
      const estado = calcularEstado(distanciaDetectada);

      const { boundingBox, centro } = celdaGeografica(colIdx, filaIdx);

      espacios.push({
        id,
        codigo,
        columna,
        numero,
        ubicacion: {
          nombre: "Parqueadero UTEQ - Campus La María",
          latitud: centro.lat,
          longitud: centro.lng,
          boundingBox,
        },
        distanciaDetectada,
        estado,
        fechaHora: ahora,
      });
    }
  }
  return espacios;
}

// Selecciona aleatoriamente una fracción de los espacios y les asigna
// una nueva lectura de distancia/estado, simulando eventos de sensores reales.
export function simularActualizacion(espacios, fraccion = 0.15) {
  const cantidad = Math.max(1, Math.round(espacios.length * fraccion));
  const indices = new Set();
  while (indices.size < cantidad) {
    indices.add(Math.floor(Math.random() * espacios.length));
  }

  const ahora = Date.now();
  const actualizados = [];

  indices.forEach((idx) => {
    const espacio = espacios[idx];
    const estadoDeseado = Math.random() < 0.5 ? "libre" : "ocupado";
    const distanciaDetectada = distanciaAleatoria(estadoDeseado);
    const estado = calcularEstado(distanciaDetectada);
    actualizados.push({
      ...espacio,
      distanciaDetectada,
      estado,
      fechaHora: ahora,
    });
  });

  return actualizados;
}

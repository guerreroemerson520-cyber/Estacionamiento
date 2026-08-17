// Geometría del terreno del parqueadero UTEQ
// Los 4 puntos delimitan un cuadrilátero (no perfectamente rectangular).
// P1 y P2 forman el borde oeste (P1 = norte, P2 = sur).
// P4 y P3 forman el borde este (P4 = norte, P3 = sur).
// Se usa interpolación bilineal para ubicar cada una de las 80 celdas
// (4 columnas x 20 espacios) dentro del terreno real.

export const PUNTOS = {
  P1: { lat: -1.0122617572453996, lng: -79.4682858877737 },
  P2: { lat: -1.0125032549290254, lng: -79.4682998912032 },
  P3: { lat: -1.012570971500396, lng: -79.46748620024898 },
  P4: { lat: -1.0123403901396444, lng: -79.46746240847104 },
};

export const BOUNDING_BOX_GENERAL = {
  norte: -1.0122617572453996,
  sur: -1.012570971500396,
  oeste: -79.4682998912032,
  este: -79.46746240847104,
};

export const COLUMNAS = 4;
export const ESPACIOS_POR_COLUMNA = 20;
export const TOTAL_ESPACIOS = COLUMNAS * ESPACIOS_POR_COLUMNA;

// Dimensiones aproximadas calculadas a partir de las coordenadas (ver PDF)
export const DIMENSIONES = {
  largoPromedioM: 91.37,
  anchoPromedioM: 26.34,
  areaAproximadaM2: 2405.74,
  anchoPorColumnaM: 6.58,
  largoPorEspacioM: 4.57,
  areaCeldaM2: 30.08,
};

function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Punto interpolado dentro del cuadrilátero P1-P2-P3-P4
// u: fracción a lo largo del ancho (0 = borde oeste/P1-P2, 1 = borde este/P4-P3)
// v: fracción a lo largo del largo (0 = borde norte/P1-P4, 1 = borde sur/P2-P3)
function puntoEnTerreno(u, v) {
  const oeste = {
    lat: lerp(PUNTOS.P1.lat, PUNTOS.P2.lat, v),
    lng: lerp(PUNTOS.P1.lng, PUNTOS.P2.lng, v),
  };
  const este = {
    lat: lerp(PUNTOS.P4.lat, PUNTOS.P3.lat, v),
    lng: lerp(PUNTOS.P4.lng, PUNTOS.P3.lng, v),
  };
  return {
    lat: lerp(oeste.lat, este.lat, u),
    lng: lerp(oeste.lng, este.lng, u),
  };
}

// Calcula el bounding box y centro geográfico de la celda (columna, fila)
// columna: 0..COLUMNAS-1 , fila: 0..ESPACIOS_POR_COLUMNA-1
export function celdaGeografica(columnaIdx, filaIdx) {
  const u0 = columnaIdx / COLUMNAS;
  const u1 = (columnaIdx + 1) / COLUMNAS;
  const v0 = filaIdx / ESPACIOS_POR_COLUMNA;
  const v1 = (filaIdx + 1) / ESPACIOS_POR_COLUMNA;

  const esquinas = [
    puntoEnTerreno(u0, v0),
    puntoEnTerreno(u1, v0),
    puntoEnTerreno(u1, v1),
    puntoEnTerreno(u0, v1),
  ];

  const lats = esquinas.map((p) => p.lat);
  const lngs = esquinas.map((p) => p.lng);

  const boundingBox = {
    norte: Math.max(...lats),
    sur: Math.min(...lats),
    oeste: Math.min(...lngs),
    este: Math.max(...lngs),
  };

  const centro = puntoEnTerreno((u0 + u1) / 2, (v0 + v1) / 2);

  return { boundingBox, centro };
}

export const LETRA_COLUMNA = ["A", "B", "C", "D"];

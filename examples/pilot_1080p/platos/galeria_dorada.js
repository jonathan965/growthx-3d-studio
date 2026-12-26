// @TOI-Histoire-inspired warm golden marble hall with columns, stained glass, carpet, and warm light.
export default {
  luz: 'interior_calido',
  cielo: { nubes: 4 },
  sala: {
    ancho: 12, fondo: 18, alto: 5.4,
    pared: '#efe5cf',
    suelo: { tipo: 'marmol', color: '#e6dfd1', metros: 2.4 },
    techo: '#f4ebda',
    zocalo: '#c8a85e', zocaloAlto: 0.24,
    huecos: [
      { pared: 'fondo', x: 0, y: 0.9, ancho: 2.8, alto: 3.8 },
    ],
  },
  fondos: [
    { tipo: 'montanas', distancia: 220, alto: 75, base: -10 },
    { tipo: 'colinas', distancia: 130, alto: 32, base: -4 },
  ],
  marcas: {
    inicio: [0, 0, -4.6],
    centro: [0, 0, 1.4],
    final: [0, 0, 4.6],
    ventanal: [0, 2.8, -9.0],
  },
  piezas: [
    // Center royal runner carpet leading toward the camera
    ['alfombra', { en: [0, 0.015, 0.0], ancho: 2.5, largo: 16.5, color: '#9e2a3b', borde: '#e3b33d', motivo: '#701926' }],
    // Grand glowing stained-glass window at the far end of the hall
    ['vidriera', { en: [0, 0.9, -8.98], ancho: 2.8, alto: 3.8, luz: true, fuerza: 1.65, semilla: 3 }],
    // Symmetric colonnade lining both sides of the hall
    ['columna', { fila: { desde: [-4.2, 0, -6.5], hasta: [-4.2, 0, 5.5], n: 5 }, alto: 5.3, radio: 0.36, color: '#f3ede0' }],
    ['columna', { fila: { desde: [4.2, 0, -6.5], hasta: [4.2, 0, 5.5], n: 5 }, alto: 5.3, radio: 0.36, color: '#f3ede0' }],
    // Warm standing golden candelabra between columns
    ['candelabro', { fila: { desde: [-3.1, 0, -4.5], hasta: [-3.1, 0, 3.5], n: 3 }, luz: true, fuerza: 1.4, alcance: 5.5 }],
    ['candelabro', { fila: { desde: [3.1, 0, -4.5], hasta: [3.1, 0, 3.5], n: 3 }, luz: true, fuerza: 1.4, alcance: 5.5 }],
    // Side stained-glass accents / framed paintings along walls
    ['cuadro', { en: [-5.96, 2.5, -2.5], gira: 90, ancho: 1.8, alto: 1.25, tipo: 'paisaje', marco: '#c9962f', semilla: 2 }],
    ['cuadro', { en: [-5.96, 2.5, 2.5], gira: 90, ancho: 1.8, alto: 1.25, tipo: 'abstracto', marco: '#c9962f', semilla: 5 }],
    ['cuadro', { en: [5.96, 2.5, -2.5], gira: -90, ancho: 1.8, alto: 1.25, tipo: 'retrato', marco: '#c9962f', semilla: 4 }],
    ['cuadro', { en: [5.96, 2.5, 2.5], gira: -90, ancho: 1.8, alto: 1.25, tipo: 'mapa', marco: '#c9962f', semilla: 7 }],
    // Hanging warm ceiling lamps down the spine
    ['lampara', { en: [0, 5.38, -3.5], tipo: 'techo', alto: 1.1, color: '#c9962f', luz: true, fuerza: 1.8, alcance: 8, colorLuz: '#ffe2a6' }],
    ['lampara', { en: [0, 5.38, 2.5], tipo: 'techo', alto: 1.1, color: '#c9962f', luz: true, fuerza: 1.8, alcance: 8, colorLuz: '#ffe2a6' }],
    // Subtle greenery flanking the glowing far window
    ['planta', { en: [-2.3, 0, -7.8], alto: 1.5, maceta: '#c9962f' }],
    ['planta', { en: [2.3, 0, -7.8], alto: 1.5, maceta: '#c9962f' }],
  ],
};

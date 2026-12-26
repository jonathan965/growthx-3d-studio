// Act 1 & Act 2 exterior set: Busy daylight city street packed with floating red excuse plaques above pedestrians.
import '../piezas/excusa.js';

export default {
  luz: 'dia',
  cielo: { nubes: 8 },
  suelo: { tipo: 'adoquin', color: '#9ea3b0', metros: 2.4 },
  fondos: [
    { tipo: 'ciudad', distancia: 140, alto: 68, base: -4, luces: false },
    { tipo: 'colinas', distancia: 260, alto: 55, base: -6 },
  ],
  marcas: {
    prota_ini: [-3.5, 0, 1.8],
    prota_fin: [1.2, 0, 1.8],
    centro: [0, 0, 0.5],
  },
  piezas: [
    ['carretera', { en: [0, 0, -2.5], largo: 64, ancho: 6.5, aceras: true, anchoAcera: 2.6 }],
    ['paso_cebra', { en: [0, 0.02, -2.5], ancho: 6.0, largo: 4.0 }],
    // Row of city buildings framing the street
    ['edificio', { en: [-15, 0, -12.5], pisos: 6, color: '#d7c7b0', semilla: 1 }],
    ['edificio', { en: [0, 0, -13.0], pisos: 8, color: '#b9cadb', semilla: 3 }],
    ['edificio', { en: [15, 0, -12.5], pisos: 5, color: '#d4b8a8', semilla: 5 }],
    ['rascacielos', { en: [11, 0, -26], pisos: 22, color: '#3f5f9a', semilla: 2 }],
    ['rascacielos', { en: [-12, 0, -28], pisos: 18, color: '#4d6f9e', semilla: 4 }],
    // Street furniture
    ['farola', { fila: { desde: [-10, 0, 0.6], hasta: [10, 0, 0.6], n: 4 }, luz: false }],
    ['semaforo', { en: [3.2, 0, 0.8], estado: 'rojo', ciclo: 6 }],
    ['banco_calle', { en: [-5.5, 0, 3.3], gira: 180 }],
    ['coche', { en: [-4.5, 0, -4.0], color: '#e23b3b' }],
    ['coche', { en: [5.5, 0, -1.2], gira: 180, color: '#2b6cb0', techo: 'taxi' }],
    // Floating red excuses above the citizens on the sidewalk
    ['excusa', { en: [-2.0, 2.38, 1.4], texto: 'TOO TIRED', ancho: 1.45, alto: 0.42, fondo: '#dc2626', borde: '#7f1d1d', fase: 0.3 }],
    ['excusa', { en: [0.8, 2.38, 1.1], texto: 'NO TIME', ancho: 1.25, alto: 0.42, fondo: '#dc2626', borde: '#7f1d1d', fase: 1.4 }],
    ['excusa', { en: [3.4, 2.38, 1.5], texto: 'NOT READY YET', ancho: 1.8, alto: 0.42, fondo: '#b91c1c', borde: '#7f1d1d', fase: 2.2 }],
    ['excusa', { en: [-4.6, 2.38, 1.2], texto: 'WAITING FOR A SIGN', ancho: 2.05, alto: 0.42, fondo: '#d97706', borde: '#78350f', fase: 3.1 }],
  ],
};

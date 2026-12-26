// Act 2 set: Modern bright office where polite lies collapse under glowing excuse plaques.
import '../piezas/excusa.js';

export default {
  luz: 'interior_calido',
  cielo: { nubes: 5 },
  sala: {
    ancho: 12, fondo: 9, alto: 3.8,
    pared: '#e8edf2',
    suelo: { tipo: 'baldosa', color: '#cfd6df', metros: 2.0 },
    techo: '#f5f7fa',
    zocalo: '#5a6578', zocaloAlto: 0.16,
    huecos: [
      { pared: 'fondo', x: -3.0, y: 1.0, ancho: 2.4, alto: 1.8 },
      { pared: 'fondo', x: 3.0, y: 1.0, ancho: 2.4, alto: 1.8 },
    ],
  },
  fondos: [{ tipo: 'ciudad', distancia: 100, alto: 60, base: -15 }],
  marcas: {
    coworker: [-2.2, 0, -0.8],
    boss: [2.2, 0, -1.2],
    prota: [0.0, 0, 1.4],
  },
  piezas: [
    ['ventana', { en: [-3.0, 1.0, -4.48], ancho: 2.4, alto: 1.8 }],
    ['ventana', { en: [3.0, 1.0, -4.48], ancho: 2.4, alto: 1.8 }],
    ['pizarra', { en: [0, 0, -4.1], ancho: 2.2, alto: 1.25, texto: 'Q4 GOALS', pie: true }],
    ['escritorio', { en: [-2.4, 0, -1.8], gira: 0, id: 'desk1' }],
    ['ordenador', { en: [-2.4, 0.75, -1.85], pantalla: 'grafica', sube: false }],
    ['silla_oficina', { en: [-2.4, 0, -2.55], color: '#3b82f6' }],
    ['escritorio', { en: [2.4, 0, -2.2], gira: 0, id: 'desk2' }],
    ['ordenador', { en: [2.4, 0.75, -2.25], pantalla: 'tabla', sube: true }],
    ['silla_oficina', { en: [2.4, 0, -2.95], color: '#334155' }],
    ['planta', { en: [-5.1, 0, -3.5], alto: 1.4 }],
    ['planta', { en: [5.1, 0, -3.5], alto: 1.4 }],
    ['lampara', { en: [-2.6, 3.78, -0.8], tipo: 'techo', alto: 0.7, color: '#334155', luz: true, fuerza: 1.5, alcance: 8 }],
    ['lampara', { en: [2.6, 3.78, -0.8], tipo: 'techo', alto: 0.7, color: '#334155', luz: true, fuerza: 1.5, alcance: 8 }],
    ['reloj_pared', { en: [0, 2.85, -4.46] }],
    ['archivador', { en: [-5.2, 0, -1.4], gira: 90 }],
    // Exposing floating excuses above coworker and boss
    ['excusa', { en: [-2.2, 2.38, -0.8], texto: 'SCROLLED 4 HOURS', ancho: 2.0, alto: 0.44, fondo: '#d97706', borde: '#78350f', luz: true, colorLuz: '#ffb020', fuerza: 1.4, fase: 0.5 }],
    ['excusa', { en: [2.2, 2.42, -1.2], texto: 'AFRAID OF LOSING CONTROL', ancho: 2.45, alto: 0.44, fondo: '#dc2626', borde: '#7f1d1d', luz: true, colorLuz: '#ff4d4d', fuerza: 1.4, fase: 1.8 }],
  ],
};

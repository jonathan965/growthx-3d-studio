// Act 1 & Act 5 set: Bedroom / Study with mirror-like framed view, glowing lamp, desk, bed, and city skyline.
import '../piezas/excusa.js';

export default {
  luz: 'interior_frio',
  cielo: { nubes: 4 },
  sala: {
    ancho: 8.2, fondo: 6.4, alto: 3.4,
    pared: '#2c3d75',
    suelo: { tipo: 'tablones', color: '#806249', vertical: false, metros: 1.5 },
    techo: '#1d2448',
    zocalo: '#cdc8e2', zocaloAlto: 0.16,
    huecos: [{ pared: 'fondo', x: -1.9, y: 1.0, ancho: 1.6, alto: 1.4 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 95, alto: 52, base: -12, luces: true, encendidas: 0.55 }],
  marcas: {
    espejo_pos: [-0.25, 0, -2.0],
    puesto: [0.65, 0, -1.15],
    cama_pos: [-1.35, 0, 1.1],
    centro: [0.0, 0, 0.2],
  },
  piezas: [
    ['ventana', { en: [-1.9, 1.0, -3.2], ancho: 1.6, alto: 1.4, cortinas: '#c98527' }],
    ['espejo', { en: [-0.15, 1.55, -3.18], ancho: 1.1, alto: 1.35 }],
    ['escritorio', { en: [1.95, 0, -1.15], gira: -90, id: 'mesa' }],
    ['ordenador', { en: [1.98, 0.75, -1.15], gira: -90, pantalla: 'escritorio', luz: true, colorLuz: '#85bfff', fuerza: 1.9, id: 'pc' }],
    ['lampara_flexo', { en: [2.0, 0.75, -0.48], gira: -120, color: '#f97316', luz: true, colorLuz: '#ffd58a', fuerza: 2.3, alcance: 5.0 }],
    ['silla_oficina', { en: [1.05, 0, -1.15], gira: 70, color: '#2b4f8c' }],
    ['cama', { en: [-2.45, 0, 1.35], gira: 90, color: '#3b5998' }],
    ['estanteria', { en: [-3.4, 0, -2.85], alto: 2.1 }],
    ['alfombra', { en: [-0.15, 0.012, 0.3], ancho: 2.6, largo: 3.4, color: '#28457a', borde: '#f2a530', motivo: '#1e325c' }],
    ['planta', { en: [2.95, 0, -2.55], alto: 1.2 }],
    ['reloj_pared', { en: [2.45, 2.2, -3.18] }],
    ['cuadro', { en: [1.2, 2.0, -3.18], tipo: 'paisaje', marco: '#c9962f' }],
    // Glowing floating excuse sign (hidden or positioned per shot in historia.js via id/placement)
    ['excusa', { en: [-0.1, 2.35, -1.1], texto: "I'LL START MONDAY", ancho: 1.95, alto: 0.44, fondo: '#dc2626', borde: '#7f1d1d', luz: true, colorLuz: '#ff4d4d', fuerza: 1.6, id: 'excusa_main' }],
  ],
};

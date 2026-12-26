// Moody 2 AM bedroom/study contrasting cool night city outside with warm desk lamp inside.
export default {
  luz: 'interior_frio',
  cielo: { nubes: 4 },
  sala: {
    ancho: 8, fondo: 6.4, alto: 3.3,
    pared: '#2d3b75',
    suelo: { tipo: 'tablones', color: '#7d6047', vertical: false, metros: 1.5 },
    techo: '#1f254a',
    zocalo: '#c8c4de', zocaloAlto: 0.16,
    huecos: [{ pared: 'fondo', x: -1.8, y: 1.0, ancho: 1.6, alto: 1.4 }],
  },
  fondos: [{ tipo: 'ciudad', distancia: 100, alto: 55, base: -14, luces: true, encendidas: 0.55 }],
  marcas: {
    puesto: [0.55, 0, -1.25],
    pantalla: [1.62, 1.2, -1.25],
    cama_centro: [-1.4, 0, 0.9],
  },
  piezas: [
    ['ventana', { en: [-1.8, 1.0, -3.2], ancho: 1.6, alto: 1.4, cortinas: '#c98527' }],
    ['escritorio', { en: [1.85, 0, -1.25], gira: -90, id: 'mesa' }],
    ['ordenador', { en: [1.88, 0.75, -1.25], gira: -90, pantalla: 'codigo', luz: true, colorLuz: '#85bfff', fuerza: 2.1, id: 'pc' }],
    ['lampara_flexo', { en: [1.9, 0.75, -0.58], gira: -120, color: '#f97316', luz: true, colorLuz: '#ffd58a', fuerza: 2.2, alcance: 4.5 }],
    ['silla_oficina', { en: [-0.25, 0, -1.25], gira: 70, color: '#2b4f8c' }],
    ['estanteria', { en: [-3.3, 0, -2.9], alto: 2.1 }],
    ['cama', { en: [-2.35, 0, 1.3], gira: 90, color: '#3a5795' }],
    ['alfombra', { en: [-0.2, 0.012, 0.25], ancho: 2.6, largo: 3.4, color: '#28457a', borde: '#f2a530', motivo: '#1e325c' }],
    ['cuadro', { en: [0.5, 1.95, -3.19], tipo: 'paisaje', marco: '#c9962f' }],
    ['planta', { en: [2.85, 0, -2.6], alto: 1.2 }],
    ['papelera', { en: [1.1, 0, -2.45] }],
    ['reloj_pared', { en: [2.4, 2.15, -3.18] }],
  ],
};

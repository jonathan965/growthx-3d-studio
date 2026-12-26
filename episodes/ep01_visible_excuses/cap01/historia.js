import { crearCorto } from './motor/src/motor.js';
import cuarto from './platos/cuarto.js';
import calle_ciudad from './platos/calle_ciudad.js';

const ciudadano = (ropaColor, sombrero = null) => ({
  ropa: { color: ropaColor, patron: 'traje', color2: '#ece9e1', corbata: '#334155' },
  sombrero,
  colorSombrero: '#252630',
});

crearCorto({
  duracion: 36.22,
  palabras: './palabras.json',
  platos: { cuarto, calle_ciudad },
  reparto: {
    tu: { ropa: { color: '#334155' }, pelo: 'corto', colorPelo: '#3f2e22', cejas: 'gruesas' },
    c1: ciudadano('#475569', 'sombrero'),
    c2: ciudadano('#334155', 'boina'),
    c3: ciudadano('#64748b', 'gorra'),
    c4: ciudadano('#1e293b', 'chistera'),
  },
  subtitulos: { y: 0.85, tam: 0.044, mayusculas: false },
  grado: { saturacion: 1.15, contraste: 1.07, vineta: 0.16, resplandor: 0.55, exposicion: 1.03 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // Mirror discovery: floating red "I'LL START MONDAY"
    {
      plato: 'cuarto', de: 0, sacudidas: ['p11'],
      camara: [
        { pos: [-1.45, 1.85, 3.1], mira: [-0.1, 1.45, -1.6], focal: 30 },
        { t: 'p14', pos: [-0.55, 1.65, 2.3], mira: [-0.1, 1.6, -1.1], focal: 38, mov: 'suave', dur: 1.8 },
      ],
      actores: {
        tu: {
          en: [-0.1, 0, -1.1], pose: 'abajo', expresion: 'pensativo', habla: ['p0', 'p51f'],
          acciones: [
            { t: 'p11', expresion: 'sorpresa', pose: 'arriba', bote: true },
            { t: 'p29', expresion: 'miedo', pose: 'rascar' },
            { t: 'p35', pose: 'alto', expresion: 'nervioso' },
          ],
        },
      },
      efectos: [
        { tipo: 'exclamacion', sobre: 'tu', t: 'p11' },
        { tipo: 'sudor', sobre: 'tu', t: 'p29', hasta: 'p45' },
      ],
    },
    // Step outside onto the busy city street full of glowing red excuses
    {
      plato: 'calle_ciudad', de: 'p52', transicion: 'barrido',
      camara: [
        { pos: [-2.4, 2.0, 7.6], mira: [0.3, 1.55, 0.2], focal: 28 },
        { t: 'p68', pos: [1.6, 1.75, 6.4], mira: [0.2, 1.55, 1.0], focal: 34, mov: 'suave', dur: 3.0 },
      ],
      actores: {
        tu: {
          en: [-3.4, 0, 2.1], pose: 'abajo', expresion: 'sorpresa', habla: ['p52', 'p100f'],
          acciones: [
            { t: 'p52', anda: [0.2, 0, 2.2], dur: 4.5, expresion: 'miedo' },
            { t: 'p76', pose: 'encoger', expresion: 'nervioso' },
          ],
        },
        c1: { en: [-2.0, 0, 1.4], mira: 'der', pose: 'abajo', expresion: 'aburrido', acciones: [{ t: 'p60', anda: [-0.8, 0, 1.4], dur: 6.0 }] },
        c2: { en: [0.8, 0, 1.1], mira: 'izq', pose: 'pensar', expresion: 'nervioso' },
        c3: { en: [3.4, 0, 1.5], mira: 'izq', pose: 'cruzados', expresion: 'serio' },
        c4: { en: [-4.6, 0, 1.2], mira: 'der', pose: 'abajo', expresion: 'triste' },
      },
      efectos: [
        { tipo: 'exclamacion', sobre: 'tu', t: 'p61' },
      ],
    },
  ],
});

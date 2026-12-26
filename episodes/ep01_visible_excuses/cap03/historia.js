import { crearCorto } from './motor/src/motor.js';
import galeria_silencio from './platos/galeria_silencio.js';

const traje = (corbata, sombrero) => ({
  ropa: { color: '#1b1e28', patron: 'traje', color2: '#ece9e1', corbata },
  sombrero,
  colorSombrero: '#252630',
  gafas: 'sol',
});

crearCorto({
  duracion: 33.78,
  palabras: './palabras.json',
  platos: { galeria_silencio },
  reparto: {
    mentor: {
      ropa: { color: '#2563eb' },
      sombrero: 'gorro',
      colorSombrero: '#f97316',
      colorSombrero2: '#ea580c',
      cejas: 'gruesas',
    },
    tu: { ropa: { color: '#334155' }, pelo: 'corto', colorPelo: '#3f2e22', cejas: 'gruesas' },
    crowd1: traje('#3b82f6', 'sombrero'),
    crowd2: traje('#eab308', 'chistera'),
    crowd3: traje('#64748b', 'boina'),
    crowd4: traje('#10b981', 'sombrero'),
  },
  subtitulos: { y: 0.85, tam: 0.044, mayusculas: false },
  grado: { saturacion: 1.16, contraste: 1.08, vineta: 0.18, resplandor: 0.58, exposicion: 1.04 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // Wide golden marble hall reveal: orange-beanie mentor walks forward with NO sign above his head
    {
      plato: 'galeria_silencio', de: 0, transicion: 'fundido',
      camara: [
        { pos: [0.0, 1.85, 7.6], mira: [0.0, 1.45, -3.5], focal: 28 },
        { t: 'p28', pos: [0.7, 1.58, 5.4], mira: [0.0, 1.5, -0.2], focal: 34, mov: 'suave', dur: 3.2 },
      ],
      actores: {
        mentor: {
          en: [0, 0, -4.4], pose: 'abajo', expresion: 'serio',
          acciones: [{ t: 'p2', anda: [0, 0, 0.8], dur: 7.5, expresion: 'contento' }],
        },
        crowd1: { en: [-2.2, 0, -2.5], mira: 'der', pose: 'cruzados', expresion: 'sorpresa' },
        crowd2: { en: [2.2, 0, -2.2], mira: 'izq', pose: 'cruzados', expresion: 'sospecha' },
        crowd3: { en: [-2.2, 0, 0.2], mira: 'der', pose: 'pensar', expresion: 'sorpresa' },
        crowd4: { en: [2.2, 0, 0.5], mira: 'izq', pose: 'abajo', expresion: 'sorpresa' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 2.7, -7.8], t: 'p18', hasta: 'p45', n: 8 },
      ],
    },
    // Confrontation close-up: "I didn't turn it off. I just stopped feeding it."
    {
      plato: 'galeria_silencio', de: 'p48', foco: 'mentor', desenfoque: 6,
      camara: [
        { pos: [-1.1, 1.52, 4.4], mira: [0.05, 1.38, 1.0], focal: 42 },
        { t: 'p82', pos: [0.65, 1.48, 3.8], mira: [0.0, 1.4, 0.8], focal: 46, mov: 'suave', dur: 2.0 },
      ],
      actores: {
        mentor: {
          en: [0, 0, 0.8], mira: 'der', pose: 'jarras', expresion: 'pensativo',
          habla: ['p84', 'p102f'],
          acciones: [{ t: 'p88', pose: 'encoger', expresion: 'contento' }],
        },
        tu: {
          en: [1.05, 0, 1.8], mira: 'izq', pose: 'senalar', expresion: 'sorpresa',
          habla: ['p58', 'p76f'],
        },
        crowd1: { en: [-2.2, 0, -2.5], mira: 'der', pose: 'abajo', expresion: 'serio' },
        crowd2: { en: [2.2, 0, -2.2], mira: 'izq', pose: 'abajo', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'interrogacion', sobre: 'tu', t: 'p60' },
      ],
    },
  ],
});

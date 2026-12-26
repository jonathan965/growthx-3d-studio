// GROWTHx 11.6s 1920x1080 2.5D/3D Horizontal Pilot — anim-cartoon engine + Dan (ElevenLabs).
import { crearCorto } from './motor/src/motor.js';
import cuarto_2am from './platos/cuarto_2am.js';
import galeria_dorada from './platos/galeria_dorada.js';

const trajeBase = (colorCorbata = '#c0392b', sombrero = 'sombrero') => ({
  ropa: { color: '#1b1e28', patron: 'traje', color2: '#ece9e1', corbata: colorCorbata },
  sombrero,
  colorSombrero: '#252630',
  gafas: 'sol',
});

crearCorto({
  duracion: 11.6,
  palabras: './palabras.json',
  platos: { cuarto_2am, galeria_dorada },
  reparto: {
    prota: {
      ropa: { color: '#2563eb' },
      sombrero: 'gorro',
      colorSombrero: '#f97316',
      colorSombrero2: '#ea580c',
      cejas: 'gruesas',
    },
    crowd1: trajeBase('#3b82f6', 'sombrero'),
    crowd2: trajeBase('#eab308', 'chistera'),
    crowd3: trajeBase('#64748b', 'boina'),
    crowd4: trajeBase('#10b981', 'sombrero'),
    crowd5: trajeBase('#f97316', 'chistera'),
    crowd6: trajeBase('#94a3b8', 'boina'),
  },
  subtitulos: { y: 0.85, tam: 0.046, mayusculas: false },
  grado: { saturacion: 1.16, contraste: 1.08, vineta: 0.18, resplandor: 0.55, exposicion: 1.04 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // Shot 1 (0.00 -> 2.90s): "Everyone waits for a sign to change their life."
    // Moody 2 AM bedroom/study, camera glides in toward protagonist staring thoughtfully at phone/laptop.
    {
      plato: 'cuarto_2am',
      de: 0,
      camara: [
        { pos: [-1.8, 1.85, 3.8], mira: [0.45, 1.1, -1.2], focal: 30 },
        { t: 'p4', a: 'prota', plano: 'medio', lado: -22, focal: 42 },
      ],
      actores: {
        prota: {
          en: 'puesto',
          mira: 'der',
          pose: 'pensar',
          expresion: 'pensativo',
          habla: ['p0', 'p8f'],
          acciones: [{ t: 'p4', pose: 'encoger', expresion: 'aburrido' }],
        },
      },
      efectos: [{ tipo: 'interrogacion', sobre: 'prota', t: 'p4' }],
    },

    // Shot 2 (2.90 -> 6.82s): "While the people you admire already walked past the crowd in silence."
    // Sweep into the warm golden marble hall (@TOI-Histoire mood) with suited crowd flanking the carpet as prota walks boldly forward.
    {
      plato: 'galeria_dorada',
      de: 'p9',
      transicion: 'barrido',
      camara: [
        { pos: [0.0, 1.85, 7.6], mira: [0.0, 1.45, -3.5], focal: 28 },
        { t: 'p15', pos: [0.65, 1.55, 6.2], mira: [0.0, 1.35, -0.5], focal: 34, mov: 'suave', dur: 2.2 },
      ],
      actores: {
        prota: {
          en: [0, 0, -4.4],
          pose: 'abajo',
          expresion: 'serio',
          habla: ['p9', 'p20f'],
          acciones: [
            { t: 'p9', anda: [0, 0, 1.8], dur: 3.6, expresion: 'orgulloso' },
          ],
        },
        crowd1: { en: [-2.15, 0, -2.8], mira: 'der', pose: 'cruzados', expresion: 'sospecha' },
        crowd2: { en: [2.15, 0, -2.4], mira: 'izq', pose: 'cruzados', expresion: 'sorpresa' },
        crowd3: { en: [-2.15, 0, -0.4], mira: 'der', pose: 'pensar', expresion: 'serio' },
        crowd4: { en: [2.15, 0, 0.0], mira: 'izq', pose: 'abajo', expresion: 'pensativo' },
        crowd5: { en: [-2.15, 0, 2.0], mira: 'der', pose: 'atras', expresion: 'sorpresa' },
        crowd6: { en: [2.15, 0, 2.3], mira: 'izq', pose: 'atras', expresion: 'serio' },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 2.6, -7.8], t: 'p12', hasta: 'p20', n: 8 },
      ],
    },

    // Shot 3 (6.82 -> 8.32s): "You don't need more motivation."
    // Tight heroic medium close-up with shallow depth of field.
    {
      plato: 'galeria_dorada',
      de: 'p21',
      foco: 'prota',
      desenfoque: 6,
      camara: [
        { pos: [-0.85, 1.48, 4.9], mira: [0.0, 1.38, 1.8], focal: 46, empuje: 0.08 },
      ],
      actores: {
        prota: {
          en: [0, 0, 1.8],
          pose: 'senalar',
          expresion: 'enfado',
          habla: ['p21', 'p25f'],
          acciones: [{ t: 'p23', pose: 'alto', expresion: 'serio', bote: true }],
        },
        crowd1: { en: [-2.15, 0, -2.8], mira: 'der', pose: 'cruzados', expresion: 'serio' },
        crowd2: { en: [2.15, 0, -2.4], mira: 'izq', pose: 'cruzados', expresion: 'serio' },
        crowd3: { en: [-2.15, 0, -0.4], mira: 'der', pose: 'abajo', expresion: 'sorpresa' },
        crowd4: { en: [2.15, 0, 0.0], mira: 'izq', pose: 'abajo', expresion: 'sorpresa' },
      },
    },

    // Shot 4 (8.32 -> 11.60s): "You need one honest hour today."
    // Warm empowering finale with subtle golden spark burst.
    {
      plato: 'galeria_dorada',
      de: 'p26',
      camara: [
        { pos: [0.55, 1.42, 4.35], mira: [0.0, 1.35, 1.8], focal: 42 },
        { t: 'p29', pos: [0.0, 1.38, 3.85], mira: [0.0, 1.38, 1.8], focal: 45, mov: 'suave', dur: 1.5 },
      ],
      actores: {
        prota: {
          en: [0, 0, 1.8],
          pose: 'jarras',
          expresion: 'orgulloso',
          habla: ['p26', 'p31f'],
          acciones: [{ t: 'p29', pose: 'celebrar', expresion: 'contento', bote: true }],
        },
        crowd1: { en: [-2.15, 0, -2.8], mira: 'der', pose: 'saludar', expresion: 'contento' },
        crowd2: { en: [2.15, 0, -2.4], mira: 'izq', pose: 'saludar', expresion: 'contento' },
        crowd3: { en: [-2.15, 0, -0.4], mira: 'der', pose: 'abajo', expresion: 'contento' },
        crowd4: { en: [2.15, 0, 0.0], mira: 'izq', pose: 'abajo', expresion: 'contento' },
      },
      efectos: [
        { tipo: 'bombilla', sobre: 'prota', t: 'p28' },
        { tipo: 'brillos', en: [0, 2.35, 1.8], t: 'p29', hasta: 'p31f', n: 10 },
      ],
    },
  ],
});

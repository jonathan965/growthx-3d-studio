import { crearCorto } from './motor/src/motor.js';
import oficina from './platos/oficina.js';
import calle_ciudad from './platos/calle_ciudad.js';

crearCorto({
  duracion: 38.92,
  palabras: './palabras.json',
  platos: { oficina, calle_ciudad },
  reparto: {
    tu: { ropa: { color: '#334155' }, pelo: 'corto', colorPelo: '#3f2e22', cejas: 'gruesas' },
    coworker: { ropa: { color: '#2563eb', patron: 'traje', color2: '#f8fafc', corbata: '#f59e0b' }, pelo: 'pincho', gafas: 'redondas' },
    boss: { ropa: { color: '#1e293b', patron: 'traje', color2: '#f8fafc', corbata: '#dc2626' }, sombrero: 'chistera', bigote: 'fino', ancho: 1.15 },
    c1: { ropa: { color: '#475569', patron: 'traje', color2: '#e2e8f0' }, sombrero: 'sombrero' },
    c2: { ropa: { color: '#334155', patron: 'traje', color2: '#e2e8f0' }, sombrero: 'boina' },
  },
  subtitulos: { y: 0.85, tam: 0.044, mayusculas: false },
  grado: { saturacion: 1.14, contraste: 1.07, vineta: 0.16, resplandor: 0.55, exposicion: 1.02 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // Office chaos: coworker & boss exposed
    {
      plato: 'oficina', de: 0,
      camara: [
        { pos: [0.0, 2.0, 5.8], mira: [0.0, 1.5, -1.2], focal: 28 },
        { t: 'p18', pos: [-1.1, 1.65, 3.2], mira: [-2.1, 1.65, -0.8], focal: 38, mov: 'suave', dur: 1.8 },
        { t: 'p43', pos: [1.1, 1.7, 3.4], mira: [2.1, 1.65, -1.2], focal: 38, mov: 'suave', dur: 1.8 },
      ],
      actores: {
        tu: { en: [0.0, 0, 1.5], pose: 'abajo', expresion: 'sorpresa', habla: ['p0', 'p60f'] },
        coworker: {
          en: [-2.2, 0, -0.8], mira: 'der', pose: 'encoger', expresion: 'nervioso',
          acciones: [{ t: 'p38', expresion: 'miedo', pose: 'taparse', bote: true }],
        },
        boss: {
          en: [2.2, 0, -1.2], mira: 'izq', pose: 'senalar', expresion: 'orgulloso',
          acciones: [{ t: 'p51', expresion: 'nervioso', pose: 'rascar' }],
        },
      },
      efectos: [
        { tipo: 'sudor', sobre: 'coworker', t: 'p38', hasta: 'p45' },
        { tipo: 'exclamacion', sobre: 'boss', t: 'p51' },
      ],
    },
    // Back to street: polite lies collapse in awkward silence
    {
      plato: 'calle_ciudad', de: 'p61', transicion: 'barrido',
      camara: [
        { pos: [-1.8, 1.9, 6.8], mira: [0.2, 1.5, 1.0], focal: 30, empuje: 0.06 },
        { t: 'p80', pos: [1.2, 1.65, 5.2], mira: [0.0, 1.45, 1.4], focal: 38, mov: 'suave', dur: 2.0 },
      ],
      actores: {
        tu: { en: [0.0, 0, 1.8], pose: 'pensar', expresion: 'serio', habla: ['p61', 'p97f'] },
        c1: { en: [-2.0, 0, 1.4], mira: 'der', pose: 'taparse', expresion: 'miedo' },
        c2: { en: [2.8, 0, 1.3], mira: 'izq', pose: 'taparse', expresion: 'nervioso' },
      },
      efectos: [
        { tipo: 'sudor', sobre: 'c1', t: 'p64', hasta: 'p80' },
      ],
    },
  ],
});

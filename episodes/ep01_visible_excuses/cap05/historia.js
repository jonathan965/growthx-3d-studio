import { crearCorto } from './motor/src/motor.js';
import cuarto from './platos/cuarto.js';
import galeria_silencio from './platos/galeria_silencio.js';

crearCorto({
  duracion: 50.76,
  palabras: './palabras.json',
  platos: { cuarto, galeria_silencio },
  reparto: {
    tu: { ropa: { color: '#334155' }, pelo: 'corto', colorPelo: '#3f2e22', cejas: 'gruesas' },
    mentor: {
      ropa: { color: '#2563eb' },
      sombrero: 'gorro',
      colorSombrero: '#f97316',
      colorSombrero2: '#ea580c',
      cejas: 'gruesas',
    },
  },
  subtitulos: { y: 0.85, tam: 0.044, mayusculas: false },
  grado: { saturacion: 1.16, contraste: 1.08, vineta: 0.18, resplandor: 0.58, exposicion: 1.04 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // Back in bedroom at night: opening the notebook, red sign flickers and dissolves
    {
      plato: 'cuarto', de: 0,
      camara: [
        { pos: [-1.4, 1.85, 3.2], mira: [0.1, 1.45, -1.1], focal: 30 },
        { t: 'p55', pos: [-0.45, 1.58, 2.2], mira: [0.55, 1.25, -1.15], focal: 40, mov: 'suave', dur: 2.6 },
      ],
      actores: {
        tu: {
          en: [-0.1, 0, -1.1], pose: 'pensar', expresion: 'pensativo', habla: ['p0', 'p96f'],
          acciones: [
            { t: 'p45', anda: [0.65, 0, -1.15], dur: 2.2, expresion: 'serio' },
            { t: 'p64', pose: 'teclear', expresion: 'orgulloso' },
            { t: 'p92', pose: 'arriba', expresion: 'contento', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'destello', en: [-0.1, 2.35, -1.1], t: 'p92', color: '#ffd98a', escala: 0.9 },
        { tipo: 'brillos', en: [-0.1, 2.35, -1.1], t: 'p93', hasta: 'p96f', n: 14 },
      ],
    },
    // Earned GROWTHx closing reflection & comment CTA in sunlit golden hall (no excuse signs left!)
    {
      plato: 'galeria_silencio', de: 'p97', transicion: 'fundido',
      camara: [
        { pos: [0.0, 1.62, 5.2], mira: [0.0, 1.4, 0.8], focal: 36 },
        { t: 'p135', pos: [0.0, 1.48, 3.85], mira: [0.0, 1.4, 0.8], focal: 44, mov: 'suave', dur: 2.2 },
      ],
      actores: {
        mentor: {
          en: [0, 0, 0.8], pose: 'jarras', expresion: 'orgulloso', habla: ['p97', 'p155f'],
          acciones: [
            { t: 'p128', pose: 'senalar', expresion: 'serio' },
            { t: 'p142', pose: 'saludar', expresion: 'contento', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0, 2.4, 0.8], t: 'p142', hasta: 'p155f', n: 10 },
      ],
    },
  ],
});

import { crearCorto } from './motor/src/motor.js';
import galeria_silencio from './platos/galeria_silencio.js';
import cuarto from './platos/cuarto.js';

crearCorto({
  duracion: 32.6,
  palabras: './palabras.json',
  platos: { galeria_silencio, cuarto },
  reparto: {
    mentor: {
      ropa: { color: '#2563eb' },
      sombrero: 'gorro',
      colorSombrero: '#f97316',
      colorSombrero2: '#ea580c',
      cejas: 'gruesas',
    },
    tu: { ropa: { color: '#334155' }, pelo: 'corto', colorPelo: '#3f2e22', cejas: 'gruesas' },
  },
  subtitulos: { y: 0.85, tam: 0.044, mayusculas: false },
  grado: { saturacion: 1.16, contraste: 1.08, vineta: 0.18, resplandor: 0.56, exposicion: 1.03 },
  tinta: { color: '#0d0a12', cerca: 3.4, lejos: 2.2 },
  planos: [
    // The mechanism explained in the golden hall
    {
      plato: 'galeria_silencio', de: 0, foco: 'mentor', desenfoque: 6,
      camara: [
        { pos: [0.85, 1.5, 4.1], mira: [0.0, 1.4, 0.8], focal: 42 },
        { t: 'p28', pos: [-0.75, 1.48, 3.65], mira: [0.0, 1.4, 0.8], focal: 46, mov: 'suave', dur: 2.2 },
      ],
      actores: {
        mentor: {
          en: [0, 0, 0.8], pose: 'senalar', expresion: 'serio', habla: ['p0', 'p58f'],
          acciones: [
            { t: 'p18', pose: 'pensar', expresion: 'pensativo' },
            { t: 'p40', pose: 'alto', expresion: 'orgulloso', bote: true },
          ],
        },
      },
      efectos: [
        { tipo: 'bombilla', sobre: 'mentor', t: 'p14' },
      ],
    },
    // Cut to bedroom contrast: moving while tired beats waiting for motivation
    {
      plato: 'cuarto', de: 'p59', transicion: 'barrido',
      camara: [
        { pos: [-1.1, 1.72, 2.8], mira: [0.4, 1.25, -1.15], focal: 34, empuje: 0.06 },
      ],
      actores: {
        tu: {
          en: [0.65, 0, -1.15], mira: 'der', pose: 'teclear', expresion: 'serio',
          habla: ['p59', 'p89f'],
          acciones: [{ t: 'p76', expresion: 'orgulloso', pose: 'jarras' }],
        },
      },
      efectos: [
        { tipo: 'brillos', en: [0.65, 2.25, -1.15], t: 'p76', hasta: 'p89f', n: 8 },
      ],
    },
  ],
});

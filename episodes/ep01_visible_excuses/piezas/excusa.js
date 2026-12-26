// Floating glowing excuse plaque hovering smoothly above a character's head.
// Reuses motor's built-in `Pieza` and `p.cartel()` so it inherits ink outlines and stays crisp on camera.
import { Pieza, registrar } from '../motor/src/motor.js';

registrar('excusa', {
  mundo: 'comun',
  desc: 'Cartel luminoso flotante con una excusa que levita suavemente sobre la cabeza de un personaje.',
  op: {
    texto: "I'LL START MONDAY",
    ancho: 1.75,
    alto: 0.48,
    fondo: '#dc2626',
    borde: '#7f1d1d',
    colorTexto: '#ffffff',
    luz: false,
    colorLuz: '#ff4d4d',
    fuerza: 1.4,
    fase: 0,
    amplitud: 0.06,
  },
}, (o) => {
  const p = new Pieza('excusa');
  const flot = p.parte('flot', { en: [0, 0, 0] });
  // Thin inked backing frame
  flot.caja({
    tam: [o.ancho + 0.08, o.alto + 0.08, 0.06],
    en: [0, 0, 0],
    centro: true,
    color: o.borde,
    emite: o.fondo,
    fuerza: 0.45,
    sombra: false,
  });
  // Front & back crisp readable unlit text faces
  flot.cartel({
    texto: o.texto,
    tam: [o.ancho, o.alto],
    en: [0, 0, 0.036],
    fondo: o.fondo,
    colorTexto: o.colorTexto,
    borde: o.borde,
  });
  flot.cartel({
    texto: o.texto,
    tam: [o.ancho, o.alto],
    en: [0, 0, -0.036],
    gira: 180,
    fondo: o.fondo,
    colorTexto: o.colorTexto,
    borde: o.borde,
    funde: true,
  });
  if (o.luz) {
    flot.luz({ en: [0, 0, 0.25], color: o.colorLuz, fuerza: o.fuerza, alcance: 4.5 });
  }
  p.anima((t, g) => {
    const f = g.userData.partes.flot;
    if (f) {
      f.position.y = Math.sin(t * 2.1 + o.fase) * o.amplitud;
      f.rotation.z = Math.sin(t * 1.1 + o.fase) * 0.025;
    }
  });
  return p.fin();
});

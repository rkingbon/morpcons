/** @mc-source  Biohazard: idle ↔ warning — the three interlocking hooks push out from the center ring and the symbol pulses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, polar } from '../shapes.js';

const C = [12, 13];
const GAP = 28; // half of each hook's outward opening, degrees
// each hook is a circle passing through the center, opened on the outside; the center ring mask
// cuts their inner ends so the three hooks interlock around a small ring
const hook = (a, r) => arc(...polar(...C, r, a), r, a + GAP, a + 360 - GAP);
const part = (a) => ({ d: hook(a, 3.9), origin: C, mask: 'hub', warning: { d: hook(a, 4.7) } });

export default registerMorpCon(defineMorpCon({
  name: 'biohazard',
  title: 'Biohazard',
  category: 'lab',
  tier: 'paid',
  tags: ['biohazard', 'hazard', 'danger', 'virus', 'warning'],
  states: ['idle', 'warning'],
  duration: 600,
  parts: {
    hub: { role: 'mask', d: circle(...C, 3), fill: 1, maskWidth: 1.2, origin: C },
    h0: part(-90),
    h1: part(30),
    h2: part(150),
    core: { d: circle(...C, 1.8), origin: C },
  },
  loops: {
    warning: (t) => {
      const s = 1 + 0.04 * Math.sin(t / 200);
      return { h0: { scale: s }, h1: { scale: s }, h2: { scale: s }, core: { scale: 1 + 0.12 * Math.sin(t / 200) } };
    },
  },
  timing: { h0: { ease: 'outBack' }, h1: { ease: 'outBack', delay: 0.08, span: 0.92 }, h2: { ease: 'outBack', delay: 0.16, span: 0.84 } },
  transitions: {
    'idle>warning': { core: { pop: 0.4, span: 0.5 } },
  },
}));

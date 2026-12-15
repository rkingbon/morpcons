/** @mc-source  Concentric Circles: one ↔ three — the centre circle tightens as two rings ripple outward from it one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const C = [12, 12];
const ring = (r) => ({ d: circle(...C, r), origin: C, opacity: 0, scale: 0.35, three: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'concentric',
  title: 'Concentric Circles',
  category: 'geometry',
  tier: 'paid',
  tags: ['concentric', 'rings', 'ripple', 'circles', 'radius'],
  states: ['one', 'three'],
  duration: 700,
  parts: {
    core: { d: circle(...C, 5), three: { d: circle(...C, 2.5) } },
    r1: ring(6),
    r2: ring(9.5),
  },
  timing: {
    core: { span: 0.5, ease: 'outBack' },
    r1: { delay: 0.1, span: 0.55, ease: 'outBack' },
    r2: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'three>one': { r2: { delay: 0, span: 0.5, ease: 'in' }, r1: { delay: 0.2, span: 0.5, ease: 'in' }, core: { delay: 0.4, span: 0.6 } },
  },
}));

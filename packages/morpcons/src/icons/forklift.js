/** @mc-source  Forklift: down ↔ lifted — the forks slide up the mast carrying the box, with a small settle at the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const lift = (base, up) => ({ d: base, lifted: { d: up } });

export default registerMorpCon(defineMorpCon({
  name: 'forklift',
  title: 'Forklift',
  category: 'shipping',
  tier: 'paid',
  tags: ['forklift', 'lift', 'warehouse', 'loading', 'equipment'],
  states: ['down', 'lifted'],
  duration: 600,
  parts: {
    body: { d: rect(2.5, 12, 9, 4.5, 1) },
    canopy: { d: poly([3.5, 12], [4.5, 4], [9, 4], [10.5, 12]) },
    wheelB: { d: circle(4.5, 19.3, 1.9) },
    wheelF: { d: circle(10, 19.3, 1.9) },
    mast: { d: line(14, 3, 14, 21.5) },
    fork: lift(line(14, 21, 21.5, 21), line(14, 12, 21.5, 12)),
    box: lift(rect(16, 15.5, 5.5, 5.5, 0.6), rect(16, 6.5, 5.5, 5.5, 0.6)),
  },
  transitions: {
    'down>lifted': { fork: { span: 0.85, ease: 'inOut' }, box: { span: 0.85, ease: 'inOut' }, mast: { delay: 0.8, span: 0.2, hop: 0.3 } },
    'lifted>down': { fork: { span: 0.85, ease: 'inOut' }, box: { span: 0.85, ease: 'inOut' } },
  },
}));

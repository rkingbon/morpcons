/** @mc-source  Pliers: open ↔ closed — the two crossed halves pivot on the rivet, jaws meeting as the handles squeeze together. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const P = [12, 10];
// each half: jaw above the rivet, handle below on the opposite side
const halfA = 'M 11 3.5 C 10.4 6 10.8 8.2 12 10 C 13.4 12.4 15.5 15 16 20.5';
const halfB = 'M 13 3.5 C 13.6 6 13.2 8.2 12 10 C 10.6 12.4 8.5 15 8 20.5';
const OPEN = 13;

export default registerMorpCon(defineMorpCon({
  name: 'pliers',
  title: 'Pliers',
  category: 'workshop',
  tier: 'paid',
  tags: ['pliers', 'grip', 'pinch', 'tool'],
  states: ['open', 'closed'],
  duration: 420,
  parts: {
    a: { d: halfA, origin: P, rotate: -OPEN, closed: { rotate: 0 } },
    b: { d: halfB, origin: P, rotate: OPEN, closed: { rotate: 0 } },
    rivet: { d: circle(12, 10, 1), fill: 1 },
  },
  transitions: {
    'open>closed': { a: { ease: 'in', span: 0.6 }, b: { ease: 'in', span: 0.6 }, rivet: { delay: 0.55, span: 0.45, pop: 0.4 } },
    'closed>open': { a: { ease: 'outBack' }, b: { ease: 'outBack' } },
  },
}));

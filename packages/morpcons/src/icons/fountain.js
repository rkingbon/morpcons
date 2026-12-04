/** @mc-source  Fountain: off ↔ on — a jet shoots up from the top basin and water arcs spring out into the pool. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const jet = { d: line(12, 9.5, 12, 4), draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };
const arcL = { d: 'M 12 4 C 9 3 6.5 5 5.5 13.5', draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };
const arcR = { d: 'M 12 4 C 15 3 17.5 5 18.5 13.5', draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'fountain',
  title: 'Fountain',
  category: 'architecture',
  tier: 'paid',
  tags: ['fountain', 'plaza', 'park', 'water', 'square'],
  states: ['off', 'on'],
  duration: 620,
  parts: {
    pool: { d: 'M 3 16 L 21 16 M 4.5 16 L 5.5 20.5 L 18.5 20.5 L 19.5 16' },
    bowl: { d: polygon([8.5, 9.5], [15.5, 9.5], [14, 12], [10, 12]) },
    stem: { d: line(12, 12, 12, 16) },
    jet,
    arcL,
    arcR,
    dropL: { d: circle(5.5, 13.5, 0), fill: 1, opacity: 0, on: { d: circle(5.5, 13.5, 0.8), opacity: 1 } },
    dropR: { d: circle(18.5, 13.5, 0), fill: 1, opacity: 0, on: { d: circle(18.5, 13.5, 0.8), opacity: 1 } },
  },
  loops: {
    on: (t) => {
      const a = (t / 700) % 1;
      const b = (t / 700 + 0.5) % 1;
      return {
        dropL: { y: a * 1.5, opacity: 1 - a },
        dropR: { y: b * 1.5, opacity: 1 - b },
      };
    },
  },
  transitions: {
    'off>on': {
      jet: { span: 0.35, ease: 'out' },
      arcL: { delay: 0.3, span: 0.55, ease: 'out' },
      arcR: { delay: 0.3, span: 0.55, ease: 'out' },
      dropL: { delay: 0.8, span: 0.2 },
      dropR: { delay: 0.8, span: 0.2 },
    },
    'on>off': {
      dropL: { span: 0.2 },
      dropR: { span: 0.2 },
      arcL: { span: 0.55, ease: 'in' },
      arcR: { span: 0.55, ease: 'in' },
      jet: { delay: 0.45, span: 0.4, ease: 'in' },
    },
  },
}));

/** @mc-source  Typewriter: idle ↔ typing — the keys strike up and down in turn while the paper feeds up one line and a new line of type appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const paper = (t) => `M 6 11 V ${t} H 18 V 11`;
const KX = [7, 10.33, 13.67, 17];
const parts = {
  paper: { d: paper(5), typing: { d: paper(3) } },
  p1: { d: line(8.5, 8, 15.5, 8), typing: { d: line(8.5, 6, 15.5, 6) } },
  p2: { d: line(8.5, 8, 12, 8), draw: 0, typing: { draw: 1 } },
  body: { d: rect(3, 11, 18, 10, 2) },
  platen: { d: line(2, 11, 22, 11) },
  space: { d: line(9, 18, 15, 18) },
};
KX.forEach((x, i) => {
  parts[`k${i}`] = { d: circle(x, 14.5, 0.3), origin: [x, 14.5], typing: { y: i % 2 ? 0.6 : 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'typewriter',
  title: 'Typewriter',
  category: 'text',
  tier: 'paid',
  tags: ['typewriter', 'typing', 'write', 'vintage', 'author', 'keys'],
  states: ['idle', 'typing'],
  duration: 600,
  parts,
  timing: {
    paper: { delay: 0.2, span: 0.6, ease: 'outBack' },
    p1: { delay: 0.2, span: 0.6, ease: 'outBack' },
    p2: { delay: 0.55, span: 0.45, ease: 'out' },
  },
  loops: {
    typing: (t) => {
      const out = {};
      KX.forEach((_, i) => {
        const p = ((t / 520 + i * 0.37) % 1);
        out[`k${i}`] = { y: p < 0.25 ? Math.sin((p / 0.25) * Math.PI) * 1 : 0 };
      });
      return out;
    },
  },
}));

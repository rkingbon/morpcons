/** @mc-source  Notebook: blank ↔ written — three handwritten lines scribble across the spiral-bound page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// A gently wavy handwriting stroke from x0 to x1 at height y.
const scribble = (x0, x1, y) => {
  const n = 5;
  const pts = Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / (n - 1), y + (i % 2 ? -0.6 : 0.3) * (i === 0 || i === n - 1 ? 0 : 1)]);
  return blob(pts, { closed: false });
};

const write = { draw: 0, written: { draw: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'notebook',
  title: 'Notebook',
  category: 'learning',
  tier: 'free',
  tags: ['notebook', 'notes', 'journal', 'spiral', 'write'],
  states: ['blank', 'written'],
  duration: 620,
  parts: {
    cover: { d: rect(5.5, 2.5, 14.5, 19, 2) },
    ring1: { d: line(3.5, 7, 7.5, 7) },
    ring2: { d: line(3.5, 12, 7.5, 12) },
    ring3: { d: line(3.5, 17, 7.5, 17) },
    w1: { d: scribble(10.5, 16.5, 8), ...write },
    w2: { d: scribble(10.5, 16.5, 12), ...write },
    w3: { d: scribble(10.5, 14, 16), ...write },
  },
  transitions: {
    'blank>written': {
      w1: { span: 0.4, ease: 'linear' },
      w2: { delay: 0.32, span: 0.4, ease: 'linear' },
      w3: { delay: 0.64, span: 0.3, ease: 'out' },
      cover: { delay: 0.6, span: 0.4, pop: 0.04 },
    },
    'written>blank': {
      w3: { span: 0.35 },
      w2: { delay: 0.1, span: 0.4 },
      w1: { delay: 0.2, span: 0.45 },
    },
  },
}));

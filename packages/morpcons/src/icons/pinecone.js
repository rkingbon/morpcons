/** @mc-source  Pinecone: closed ↔ open — the tight scales flare outward row by row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts, line } from '../shapes.js';

// Egg outline, 12 points; `f` pushes the scale tips (every other point on the sides) outward.
const body = (f) => blob(ellipsePts(12, 12.5, 5.2, 8.3, 12).map(([x, y], i) => {
  const side = Math.sign(x - 12);
  const tip = i % 2 === 0 && side !== 0 ? f : -f * 0.15;
  return [x + side * tip, y];
}));
const row = (y, w, dip) => blob([[12 - w, y], [12, y + dip], [12 + w, y]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'pinecone',
  title: 'Pinecone',
  category: 'outdoors',
  tier: 'paid',
  tags: ['pinecone', 'cone', 'forest', 'autumn', 'seed'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    stem: { d: line(12, 4.2, 12, 2.5) },
    body: { d: body(0), origin: [12, 12.5], open: { d: body(1.1) } },
    r0: { d: row(10, 3.2, 2.6), open: { d: row(9.8, 4.4, 2.2) } },
    r1: { d: row(15, 2.6, 2.2), open: { d: row(15, 3.8, 1.9) } },
  },
  transitions: {
    'closed>open': {
      body: { span: 0.8, ease: 'outBack' },
      r1: { delay: 0.1, span: 0.7, ease: 'outBack' },
      r0: { delay: 0.25, span: 0.7, ease: 'outBack' },
    },
    'open>closed': {
      r0: { span: 0.7, ease: 'inOut' },
      r1: { delay: 0.12, span: 0.7, ease: 'inOut' },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
    },
  },
}));

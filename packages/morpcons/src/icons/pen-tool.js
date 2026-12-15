/** @mc-source  Pen Tool: idle ↔ drawing — the pen slides along, its tip tracing a bezier path that ends at a fresh anchor node. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

// Vector pen nib, tip at the bottom-left. Paths use absolute M / L / Q only, so every
// number pair is a point that place() can scale and move.
const NIB = 'M 18 11 L 16.6 17.6 Q 16.4 18.6 15.5 18.8 L 2.5 21.5 L 5.2 8.5 Q 5.4 7.6 6.4 7.4 L 13 6';
const BLOCK = 'M 13 5 L 15.5 2.5 L 21.5 8.5 L 19 11 Z';
const SLIT = 'M 2.5 21.5 L 9.6 14.4';

const r3 = (n) => Math.round(n * 1000) / 1000;
const place = (d, k, dx, dy) => {
  let i = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (m) => String(r3(12 + (Number(m) - 12) * k + (i++ % 2 ? dy : dx))));
};
const K = 0.84;
const IDLE = [0, 0];
const DRAW = [2, -2];
const pose = (d) => ({ d: place(d, K, ...IDLE), drawing: { d: place(d, K, ...DRAW) } });
const hole = (dx, dy) => circle(12 + (11 - 12) * K + dx, 12 + (13 - 12) * K + dy, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'pen-tool',
  title: 'Pen Tool',
  category: 'creative',
  tier: 'free',
  tags: ['pen', 'tool', 'vector', 'path', 'bezier'],
  states: ['idle', 'drawing'],
  duration: 560,
  parts: {
    nib: pose(NIB),
    block: pose(BLOCK),
    slit: pose(SLIT),
    hole: { d: hole(...IDLE), drawing: { d: hole(...DRAW) } },
    path: { d: 'M 4.2 5.4 C 4.2 11 4.4 15.2 6 18', draw: 0, drawing: { draw: 1 } },
    node: { d: rect(3, 3, 2.4, 2.4, 0.3), origin: [4.2, 4.2], opacity: 0, scale: 0.4, drawing: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>drawing': {
      node: { span: 0.35, ease: 'outBack' },
      nib: { delay: 0.15, span: 0.85, ease: 'inOut' },
      block: { delay: 0.15, span: 0.85, ease: 'inOut' },
      slit: { delay: 0.15, span: 0.85, ease: 'inOut' },
      hole: { delay: 0.15, span: 0.85, ease: 'inOut' },
      path: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
    'drawing>idle': {
      path: { span: 0.5 },
      node: { delay: 0.3, span: 0.5 },
      nib: { delay: 0.1, span: 0.9, ease: 'outBack' },
      block: { delay: 0.1, span: 0.9, ease: 'outBack' },
      slit: { delay: 0.1, span: 0.9, ease: 'outBack' },
      hole: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
  },
}));

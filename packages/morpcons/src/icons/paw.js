/** @mc-source  Paw Print: idle ↔ stamped — the pad squashes down and fills, then the toe pads pop in one by one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts } from '../shapes.js';

// Tilted oval as a blob (toe pads).
const oval = (cx, cy, rx, ry, deg) => {
  const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return blob(ellipsePts(0, 0, rx, ry, 8).map(([x, y]) => [cx + x * c - y * s, cy + x * s + y * c]));
};

const pad = blob([[12, 11.6], [15.4, 13], [17.6, 16.6], [15.8, 19.8], [12, 19.2], [8.2, 19.8], [6.4, 16.6], [8.6, 13]]);
const toes = [
  [4.8, 10.6, 1.7, 2.2, -25],
  [9, 6, 1.8, 2.4, -8],
  [15, 6, 1.8, 2.4, 8],
  [19.2, 10.6, 1.7, 2.2, 25],
];

const toeParts = Object.fromEntries(
  toes.map(([cx, cy, rx, ry, deg], i) => [`toe${i}`, { d: oval(cx, cy, rx, ry, deg), origin: [cx, cy], stamped: { fill: 1 } }]),
);

export default registerMorpCon(defineMorpCon({
  name: 'paw',
  title: 'Paw Print',
  category: 'creatures',
  tier: 'free',
  tags: ['paw', 'pet', 'print', 'track', 'animal'],
  states: ['idle', 'stamped'],
  duration: 600,
  parts: {
    pad: { d: pad, origin: [12, 16], stamped: { fill: 1 } },
    ...toeParts,
  },
  transitions: {
    'idle>stamped': {
      pad: { span: 0.4, pop: -0.14, ease: 'out' },
      ...Object.fromEntries(Object.keys(toeParts).map((k, i) => [k, { delay: 0.3 + i * 0.1, span: 0.4, pop: 0.35, ease: 'out' }])),
    },
    'stamped>idle': {
      ...Object.fromEntries(Object.keys(toeParts).map((k, i) => [k, { delay: i * 0.06, span: 0.4 }])),
      pad: { delay: 0.25, span: 0.5 },
    },
  },
}));

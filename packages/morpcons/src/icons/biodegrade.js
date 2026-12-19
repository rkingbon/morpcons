/** @mc-source  Biodegradable: idle ↔ decomposing — the cup's outline breaks into dashes that sink into the soil line. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Cup outline as 8 segments; each can shrink to a dash and sink.
const SEGS = [
  [7, 4, 12, 4], [12, 4, 17, 4],
  [16.6, 4, 15.8, 10], [15.8, 10, 15, 16],
  [15, 16, 12, 16], [12, 16, 9, 16],
  [9, 16, 8.2, 10], [8.2, 10, 7.4, 4],
];
const SINK = [3, 4, 4, 5, 6, 6, 5, 4];
const dash = ([x1, y1, x2, y2], dy, k) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return line(mx + (x1 - mx) * k, my + (y1 - my) * k + dy, mx + (x2 - mx) * k, my + (y2 - my) * k + dy);
};
const segParts = Object.fromEntries(SEGS.map((s, i) => [`s${i}`, {
  d: dash(s, 0, 1), mask: 'm', decomposing: { d: dash(s, SINK[i], 0.45), opacity: 0.75 },
}]));

export default registerMorpCon(defineMorpCon({
  name: 'biodegrade',
  title: 'Biodegradable',
  category: 'ecology',
  tier: 'paid',
  tags: ['biodegradable', 'compostable', 'decompose', 'natural', 'material'],
  states: ['idle', 'decomposing'],
  duration: 800,
  parts: {
    m: { role: 'mask', d: rect(0, 19.2, 24, 5), fill: 1, maskWidth: 0.5 },
    soil: { d: line(2.5, 19, 21.5, 19) },
    ...segParts,
  },
  transitions: {
    'idle>decomposing': Object.fromEntries(SEGS.map((_, i) => [`s${i}`, { delay: (i % 4) * 0.1, span: 0.7, ease: 'inOut' }])),
    'decomposing>idle': Object.fromEntries(SEGS.map((_, i) => [`s${i}`, { delay: (3 - (i % 4)) * 0.08, span: 0.7, ease: 'out' }])),
  },
}));

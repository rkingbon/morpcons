/** @mc-source  Spray Can: idle ↔ spraying — the nozzle presses down and a fan of paint dots bursts out to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const N = [12.5, 6]; // nozzle mouth
const DOTS = [[16, 3.5], [18.5, 6], [16, 8.5], [21, 3], [21, 8.5]];
const dots = Object.fromEntries(DOTS.map(([x, y], i) => [
  `d${i}`,
  { d: circle(N[0], N[1], 0.2), opacity: 0, spraying: { d: circle(x, y, 0.2), opacity: 1 } },
]));

export default registerMorpCon(defineMorpCon({
  name: 'spray-can',
  title: 'Spray Can',
  category: 'creative',
  tier: 'paid',
  tags: ['spray', 'can', 'paint', 'graffiti'],
  states: ['idle', 'spraying'],
  duration: 520,
  parts: {
    body: { d: rect(4, 10, 9, 11, 1.5) },
    shoulder: { d: 'M 5 10 Q 8.5 7 12 10' },
    nozzle: { d: rect(7, 4.5, 3, 3, 0.5), spraying: { y: 0.8 } },
    label: { d: line(4, 14.5, 13, 14.5) },
    ...dots,
  },
  loops: {
    spraying: (t) => Object.fromEntries(DOTS.map((_, i) => [`d${i}`, { opacity: 0.55 + 0.45 * Math.sin(t / 90 + i * 1.7) }])),
  },
  timing: {
    nozzle: { span: 0.35, ease: 'out' },
    ...Object.fromEntries(DOTS.map((_, i) => [`d${i}`, { delay: 0.2 + i * 0.05, span: 0.6, ease: 'out' }])),
  },
}));

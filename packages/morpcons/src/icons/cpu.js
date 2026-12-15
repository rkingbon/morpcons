/** @mc-source  CPU: idle ↔ busy — the core fills in and the pins light in a wave around the chip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Two pins per side, listed clockwise so the busy wave runs around the chip.
const pinLines = [
  line(9.5, 2, 9.5, 4.5), line(14.5, 2, 14.5, 4.5),
  line(19.5, 9.5, 22, 9.5), line(19.5, 14.5, 22, 14.5),
  line(14.5, 19.5, 14.5, 22), line(9.5, 19.5, 9.5, 22),
  line(2, 14.5, 4.5, 14.5), line(2, 9.5, 4.5, 9.5),
];
const pins = Object.fromEntries(pinLines.map((d, i) => [`p${i}`, { d }]));
const pinKeys = Object.keys(pins);

export default registerMorpCon(defineMorpCon({
  name: 'cpu',
  title: 'CPU',
  category: 'hardware',
  tier: 'free',
  tags: ['cpu', 'processor', 'chip', 'compute', 'performance', 'silicon'],
  states: ['idle', 'busy'],
  duration: 520,
  parts: {
    chip: { d: rect(4.5, 4.5, 15, 15, 2) },
    core: { d: rect(9.5, 9.5, 5, 5, 1), busy: { fill: 1 } },
    ...pins,
  },
  transitions: {
    'idle>busy': {
      core: { span: 0.6, ease: 'out', pop: 0.15 },
      ...Object.fromEntries(pinKeys.map((k, i) => [k, { delay: i * 0.05, span: 0.6 }])),
    },
    'busy>idle': { core: { span: 0.6 } },
  },
  loops: {
    busy: (t) => ({
      core: { opacity: 0.8 + 0.2 * Math.cos(t / 240) },
      ...Object.fromEntries(pinKeys.map((k, i) => [k, { opacity: 0.55 + 0.45 * Math.cos(t / 160 - i * 0.785) }])),
    }),
  },
}));

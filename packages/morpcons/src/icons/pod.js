/** @mc-source  Container: stopped ↔ running — the three cells light one by one and the bottom light keeps pulsing. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const rows = [6, 12, 18];

export default registerMorpCon(defineMorpCon({
  name: 'pod',
  title: 'Container',
  category: 'developer',
  tier: 'paid',
  tags: ['container', 'docker', 'pod', 'image', 'runtime', 'service'],
  states: ['stopped', 'running'],
  duration: 560,
  parts: {
    box: { d: rect(4, 3, 16, 18, 2.5) },
    div0: { d: line(4, 9, 20, 9) },
    div1: { d: line(4, 15, 20, 15) },
    ...Object.fromEntries(rows.map((y, i) => [`label${i}`, { d: line(7.5, y, 11, y) }])),
    ...Object.fromEntries(rows.map((y, i) => [`led${i}`, {
      d: circle(16, y, 1), origin: [16, y], fill: 1, opacity: 0.3, running: { opacity: 1 },
    }])),
  },
  loops: {
    running: (t) => ({ led2: { opacity: 0.55 + 0.45 * Math.cos((t / 1100) * Math.PI * 2) } }),
  },
  transitions: {
    'stopped>running': {
      led0: { span: 0.4, pop: 0.35 },
      led1: { delay: 0.25, span: 0.4, pop: 0.35 },
      led2: { delay: 0.5, span: 0.4, pop: 0.35 },
    },
    'running>stopped': { led2: { span: 0.5 }, led1: { delay: 0.15, span: 0.5 }, led0: { delay: 0.3, span: 0.5 } },
  },
}));

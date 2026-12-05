/** @mc-source  Radiator: cold ↔ hot — three heat waves rise off the fins one after another and keep shimmering. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const wave = (x) => `M ${x} 7 C ${x - 1.3} 5.8 ${x + 1.3} 4.2 ${x} 3`;
const heat = (x) => ({ d: wave(x), origin: [x, 7], draw: 0, opacity: 0, y: 1, hot: { draw: 1, opacity: 1, y: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'radiator',
  title: 'Radiator',
  category: 'household',
  tier: 'paid',
  tags: ['radiator', 'heater', 'heating', 'warm', 'winter'],
  states: ['cold', 'hot'],
  duration: 600,
  parts: {
    body: { d: rect(3, 9.5, 18, 9.5, 2) },
    fins: { d: 'M 7.5 9.5 L 7.5 19 M 12 9.5 L 12 19 M 16.5 9.5 L 16.5 19' },
    feet: { d: 'M 5 19 L 5 21 M 19 19 L 19 21' },
    h0: heat(7.5),
    h1: heat(12),
    h2: heat(16.5),
  },
  loops: {
    hot: (t) => ({
      h0: { y: -0.5 * Math.sin(t / 300), opacity: 0.75 + 0.25 * Math.cos(t / 300) },
      h1: { y: -0.5 * Math.sin(t / 300 + 1), opacity: 0.75 + 0.25 * Math.cos(t / 300 + 1) },
      h2: { y: -0.5 * Math.sin(t / 300 + 2), opacity: 0.75 + 0.25 * Math.cos(t / 300 + 2) },
    }),
  },
  transitions: {
    'cold>hot': {
      h0: { span: 0.6, ease: 'out' },
      h1: { delay: 0.15, span: 0.6, ease: 'out' },
      h2: { delay: 0.3, span: 0.6, ease: 'out' },
    },
    'hot>cold': { h0: { span: 0.5 }, h1: { delay: 0.1, span: 0.5 }, h2: { delay: 0.2, span: 0.5 } },
  },
}));

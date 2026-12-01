/** @mc-source  Temple: idle ↔ lit — lanterns hanging under the stacked pagoda roofs light up one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const LANTERNS = [[3.6, 16.4], [20.4, 16.4], [6.4, 10.7], [17.6, 10.7]]; // lower tier first
const lanterns = {};
const on = {};
const off = {};
LANTERNS.forEach(([x, y], i) => {
  lanterns[`l${i}`] = { d: circle(x, y, 0.4), origin: [x, y], fill: 1, opacity: 0.3, lit: { d: circle(x, y, 0.6), opacity: 1 } };
  on[`l${i}`] = { delay: 0.1 + i * 0.16, span: 0.4, ease: 'out', pop: 0.4 };
  off[`l${i}`] = { delay: (3 - i) * 0.1, span: 0.5 };
});

export default registerMorpCon(defineMorpCon({
  name: 'temple',
  title: 'Temple',
  category: 'architecture',
  tier: 'paid',
  tags: ['temple', 'pagoda', 'shrine', 'worship', 'asia'],
  states: ['idle', 'lit'],
  duration: 640,
  parts: {
    finial: { d: line(12, 2, 12, 4) },
    roof1: { d: 'M 6.5 8 C 9 7.5 11 6 12 4 C 13 6 15 7.5 17.5 8 Z' },
    core1: { d: 'M 9.5 8 L 9.5 11.5 M 14.5 11.5 L 14.5 8' },
    roof2: { d: 'M 3.5 13.5 C 6.5 13 9 12 9.5 11.5 L 14.5 11.5 C 15 12 17.5 13 20.5 13.5 Z' },
    core2: { d: 'M 7.5 13.5 L 7.5 21 M 16.5 21 L 16.5 13.5' },
    base: { d: line(3, 21, 21, 21) },
    door: { d: 'M 10.5 21 L 10.5 17 L 13.5 17 L 13.5 21' },
    ...lanterns,
  },
  transitions: { 'idle>lit': on, 'lit>idle': off },
}));

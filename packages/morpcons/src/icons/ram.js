/** @mc-source  Memory: idle ↔ active — the chips fill one after another along the stick. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const xs = [5, 10.25, 15.5];
const chips = {};
xs.forEach((x, i) => {
  chips[`c${i}`] = { d: rect(x, 9, 3.5, 4, 0.75), origin: [x + 1.75, 11], active: { fill: 1 } };
});
const chipKeys = Object.keys(chips);

export default registerMorpCon(defineMorpCon({
  name: 'ram',
  title: 'Memory',
  category: 'hardware',
  tier: 'paid',
  tags: ['ram', 'memory', 'stick', 'dimm', 'upgrade', 'module'],
  states: ['idle', 'active'],
  duration: 560,
  parts: {
    stick: { d: rect(2, 6, 20, 10, 1.5) },
    pins: { d: 'M 6.75 16 L 6.75 19 M 12 16 L 12 19 M 17.25 16 L 17.25 19' },
    ...chips,
  },
  timing: Object.fromEntries(chipKeys.map((k, i) => [k, { delay: i * 0.2, span: 0.6, ease: 'out', pop: 0.12 }])),
  transitions: {
    'active>idle': Object.fromEntries(chipKeys.map((k, i) => [k, { delay: (2 - i) * 0.15, span: 0.55 }])),
  },
  loops: {
    active: (t) => Object.fromEntries(chipKeys.map((k, i) => [k, { opacity: 0.7 + 0.3 * Math.cos(t / 180 - i * 1.2) }])),
  },
}));

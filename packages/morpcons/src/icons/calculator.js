/** @mc-source  Calculator: idle ↔ calculating — the keys press down in sequence and the display fills with a result. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const XS = [8.5, 12, 15.5];
const YS = [12.5, 15.5, 18.5];
const keys = {};
const keyTiming = {};
YS.forEach((y, r) => XS.forEach((x, c) => {
  const k = `k${r}${c}`;
  keys[k] = { d: circle(x, y, 0.25), fill: 1, origin: [x, y] };
  keyTiming[k] = { delay: (r * 3 + c) * 0.06, span: 0.4, pop: -0.7 };
}));

export default registerMorpCon(defineMorpCon({
  name: 'calculator',
  title: 'Calculator',
  category: 'math',
  tier: 'free',
  tags: ['calculator', 'calculate', 'compute', 'arithmetic', 'numbers'],
  states: ['idle', 'calculating'],
  duration: 760,
  parts: {
    body: { d: rect(5, 2, 14, 20, 2) },
    screen: { d: rect(8.5, 5, 7, 3.5, 0.8), calculating: { fill: 1 } },
    ...keys,
  },
  timing: {
    ...keyTiming,
    screen: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.15 },
  },
  transitions: {
    'calculating>idle': { screen: { delay: 0, span: 0.4, ease: 'in', pop: 0 } },
  },
}));

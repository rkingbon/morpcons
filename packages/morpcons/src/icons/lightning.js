/** @mc-source  Lightning: idle ↔ strike — the bolt jolts down, charges full and three sparks flash out of its tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar, polygon } from '../shapes.js';

const bolt = polygon([13.5, 2.5], [4.5, 13.5], [11.5, 13.5], [10, 20], [19.5, 9.5], [12.5, 9.5]);
const tip = [10, 20];
const sparks = {};
[155, 90, 25].forEach((a, i) => {
  const s = (r1, r2) => { const [x1, y1] = polar(tip[0], tip[1], r1, a); const [x2, y2] = polar(tip[0], tip[1], r2, a); return line(x1, y1, x2, y2); };
  sparks[`s${i}`] = { d: s(1.5, 2), opacity: 0, strike: { d: s(2.4, 4) } };
});
// the 90° spark would leave the safe area: keep it short
sparks.s1 = { d: line(10, 21, 10, 21.2), opacity: 0, strike: { d: line(10, 21.6, 10, 22.4) } };

export default registerMorpCon(defineMorpCon({
  name: 'lightning',
  title: 'Lightning',
  category: 'sky',
  tier: 'free',
  tags: ['lightning', 'thunder', 'storm', 'flash', 'bolt'],
  states: ['idle', 'strike'],
  duration: 480,
  parts: {
    bolt: { d: bolt, origin: [12, 11], strike: { fill: 1 } },
    ...sparks,
  },
  transitions: {
    'idle>strike': {
      bolt: { span: 0.45, ease: 'out', pop: 0.1 },
      ...Object.fromEntries(Object.keys(sparks).map((k, i) => [k, { delay: 0.25 + i * 0.05, span: 0.65, flash: 1, ease: 'out' }])),
    },
    'strike>idle': { bolt: { span: 0.6 } },
  },
}));

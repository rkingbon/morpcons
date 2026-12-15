/** @mc-source  LED: off ↔ on — the diode dome fills with light and five short rays burst out around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polar } from '../shapes.js';

const C = [12, 10];
const rays = {};
[180, -135, -90, -45, 0].forEach((a, i) => {
  const [x1, y1] = polar(C[0], C[1], 5.5, a);
  const [x2, y2] = polar(C[0], C[1], 6.5, a);
  const [x3, y3] = polar(C[0], C[1], 6.5, a);
  const [x4, y4] = polar(C[0], C[1], 8, a);
  rays[`ray${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, on: { d: line(x3, y3, x4, y4), opacity: 1 } };
});
const rayKeys = Object.keys(rays);

export default registerMorpCon(defineMorpCon({
  name: 'led',
  title: 'LED',
  category: 'hardware',
  tier: 'paid',
  tags: ['led', 'light', 'indicator', 'diode', 'status', 'lamp'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    dome: { d: 'M 8.5 15 L 8.5 10 A 3.5 3.5 0 0 1 15.5 10 L 15.5 15 Z', origin: C, on: { fill: 1 } },
    rim: { d: line(6.5, 15, 17.5, 15) },
    legA: { d: line(10, 15, 10, 21) },
    legB: { d: line(14, 15, 14, 19) },
    ...rays,
  },
  transitions: {
    'off>on': {
      dome: { span: 0.45, pop: 0.12 },
      ...Object.fromEntries(rayKeys.map((k) => [k, { delay: 0.25, span: 0.75, ease: 'out' }])),
    },
    'on>off': { ...Object.fromEntries(rayKeys.map((k) => [k, { span: 0.45 }])), dome: { delay: 0.2, span: 0.6 } },
  },
}));

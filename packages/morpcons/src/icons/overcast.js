/** @mc-source  Overcast: partly ↔ fully — a second cloud slides in from the left over the peeking sun and tucks in behind the first. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const cloud = (ox, oy, s) => {
  const P = (x, y) => `${f(ox + x * s)} ${f(oy + y * s)}`, r = (v) => f(v * s);
  return `M ${P(17.5, 19)} L ${P(9, 19)} A ${r(7)} ${r(7)} 0 1 1 ${P(15.71, 10)} L ${P(17.5, 10)} A ${r(4.5)} ${r(4.5)} 0 1 1 ${P(17.5, 19)} Z`;
};
const FRONT = cloud(5, 6.6, 0.75);
const BACK = cloud(0.6, 1.2, 0.6);
const SUN = [8, 8];
const rays = {};
for (let i = 0; i < 5; i++) {
  const a = 135 + i * 45;
  const [x1, y1] = polar(SUN[0], SUN[1], 5, a), [x2, y2] = polar(SUN[0], SUN[1], 6.2, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), mask: 'cut', fully: { opacity: 0, draw: 0 } };
}

export default registerMorpCon(defineMorpCon({
  name: 'overcast',
  title: 'Overcast',
  category: 'sky',
  tier: 'paid',
  tags: ['overcast', 'clouds', 'cloudy', 'grey', 'weather'],
  states: ['partly', 'fully'],
  duration: 620,
  parts: {
    cut: { role: 'mask', d: FRONT, fill: 1, maskWidth: 2.2 },
    sun: { d: circle(SUN[0], SUN[1], 3.2), mask: 'cut', fully: { d: circle(SUN[0], SUN[1], 2), opacity: 0 } },
    ...rays,
    back: { d: BACK, mask: 'cut', x: -9, opacity: 0, fully: { x: 0, opacity: 1 } },
    front: { d: FRONT },
  },
  transitions: {
    'partly>fully': {
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.03, span: 0.35 }])),
      sun: { delay: 0.25, span: 0.4 },
      back: { delay: 0.15, span: 0.85, ease: 'out' },
      front: { delay: 0.6, span: 0.4, hop: 0.6 },
    },
    'fully>partly': {
      back: { span: 0.6, ease: 'in' },
      sun: { delay: 0.35, span: 0.65, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.45 + i * 0.04, span: 0.38, ease: 'out' }])),
    },
  },
}));

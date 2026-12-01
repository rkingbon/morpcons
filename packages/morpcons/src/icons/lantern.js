/** @mc-source  Lantern: off ↔ on — a flame lights inside the glass and short rays glow out around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, line, polar, polygon, rect } from '../shapes.js';

const flame = (s) => blob([
  [12, 14.8 - 4.6 * s, 0], [12 + 1.5 * s, 14.8 - 2 * s], [12 + 0.9 * s, 14.8 - 0.2 * s],
  [12 - 0.9 * s, 14.8 - 0.2 * s], [12 - 1.5 * s, 14.8 - 2 * s],
]);
// Rays to the sides of the glass, around the flame's center (12, 13).
const rays = [200, 160, 340, 20];

export default registerMorpCon(defineMorpCon({
  name: 'lantern',
  title: 'Lantern',
  category: 'outdoors',
  tier: 'free',
  tags: ['lantern', 'camping', 'light', 'lamp', 'night'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    handle: { d: arc(12, 5.5, 3, 180, 360) },
    cap: { d: polygon([8.5, 5.5], [15.5, 5.5], [17, 8], [7, 8]) },
    glass: { d: rect(8, 8, 8, 10, 1) },
    base: { d: line(7, 20, 17, 20) },
    foot: { d: line(9, 18, 9, 20) },
    foot2: { d: line(15, 18, 15, 20) },
    flame: { d: flame(0.2), origin: [12, 14.8], opacity: 0, on: { d: flame(1), opacity: 1 } },
    ...Object.fromEntries(rays.map((a, i) => {
      const [x1, y1] = polar(12, 13, 6.6, a);
      const [x2, y2] = polar(12, 13, 9.2, a);
      return [`r${i}`, { d: line(x1, y1, x1, y1), opacity: 0, on: { d: line(x1, y1, x2, y2), opacity: 1 } }];
    })),
  },
  loops: {
    on: (t) => {
      const f = Math.sin(t / 140) * 0.6 + Math.sin(t / 83) * 0.4;
      const out = { flame: { scale: 1 + 0.06 * f } };
      rays.forEach((_, i) => { out[`r${i}`] = { opacity: 0.75 + 0.25 * Math.sin(t / 400 + i) }; });
      return out;
    },
  },
  transitions: {
    'off>on': {
      flame: { span: 0.55, ease: 'outBack' },
      ...Object.fromEntries(rays.map((_, i) => [`r${i}`, { delay: 0.35 + i * 0.05, span: 0.45, ease: 'out' }])),
    },
    'on>off': {
      ...Object.fromEntries(rays.map((_, i) => [`r${i}`, { span: 0.4 }])),
      flame: { delay: 0.2, span: 0.6, ease: 'in' },
    },
  },
}));

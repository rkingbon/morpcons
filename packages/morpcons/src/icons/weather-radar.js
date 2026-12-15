/** @mc-source  Weather Radar: idle ↔ scanning — a sweep line turns round the scope and the rain blobs light up as it passes over them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

const C = [12, 12];
// blobs: centre, size, and their angle clockwise from 12 o'clock (for the sweep glow)
const BLOBS = [
  { c: [16.6, 6.5], s: 0.8 },
  { c: [17.5, 15.6], s: 0.7 },
  { c: [5.3, 14.4], s: 0.8 },
];
const shape = ({ c: [x, y], s }) => blob([[x - s * 1.2, y], [x - s * 0.3, y - s * 0.9], [x + s * 1.1, y - s * 0.6], [x + s * 0.9, y + s * 0.7], [x - s * 0.4, y + s * 0.9]]);
const angleOf = ({ c: [x, y] }) => (Math.atan2(x - C[0], -(y - C[1])) * 180) / Math.PI;
const blobs = Object.fromEntries(BLOBS.map((b, i) => [`blob${i}`, { d: shape(b), fill: 1, origin: b.c, opacity: 0, scale: 0.4, scanning: { opacity: 1, scale: 1 } }]));
const SPEED = 0.24; // degrees per ms

export default registerMorpCon(defineMorpCon({
  name: 'weather-radar',
  title: 'Weather Radar',
  category: 'sky',
  tier: 'paid',
  tags: ['radar', 'weather', 'precipitation', 'map', 'scan'],
  states: ['idle', 'scanning'],
  duration: 550,
  parts: {
    scope: { d: circle(12, 12, 9.5) },
    ring: { d: circle(12, 12, 5), opacity: 0.4 },
    sweep: { d: line(12, 12, 12, 3.5), origin: C },
    hub: { d: circle(12, 12, 0.8), fill: 1 },
    ...blobs,
  },
  transitions: {
    'idle>scanning': Object.fromEntries(BLOBS.map((_, i) => [`blob${i}`, { delay: 0.15 + i * 0.12, span: 0.6, ease: 'outBack' }])),
  },
  loops: {
    scanning: (t) => {
      const a = t * SPEED;
      const out = { sweep: { rotate: a } };
      BLOBS.forEach((b, i) => {
        const since = ((((a - angleOf(b)) % 360) + 360) % 360);
        out[`blob${i}`] = { opacity: 0.3 + 0.7 * Math.exp(-since / 110) };
      });
      return out;
    },
  },
}));

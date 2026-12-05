/** @mc-source  Tongue Out: idle ↔ tongue-out — the smile flattens, a tongue drops out of it and one eye winks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// U-shaped tongue hanging from the mouth line; y0 = root, y1 = where the sides start to round.
const tongue = (y0, y1, y2) => `M 10.2 ${y0} L 10.2 ${y1} C 10.2 ${y2} 13.8 ${y2} 13.8 ${y1} L 13.8 ${y0}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-tongue',
  title: 'Tongue Out',
  category: 'faces',
  tier: 'paid',
  tags: ['tongue', 'silly', 'playful', 'goofy', 'cheeky', 'emoji'],
  states: ['idle', 'tongue-out'],
  duration: 500,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1 },
    eyeR: { d: dot(15, 9.5), fill: 1, 'tongue-out': { d: lens(15.2, 10, 1.8, 1.1, -1.1, 0.15) } },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), 'tongue-out': { d: lens(12, 14.2, 4.2, -0.9, 0.9, 0.3) } },
    tongue: { d: tongue(15.2, 15.2, 15.2), opacity: 0, 'tongue-out': { d: tongue(15, 16.6, 19.1), opacity: 1 } },
  },
  transitions: {
    'idle>tongue-out': {
      mouth: { span: 0.4 },
      tongue: { delay: 0.25, span: 0.75, ease: 'outBack' },
      eyeR: { delay: 0.4, span: 0.45 },
    },
    'tongue-out>idle': { tongue: { span: 0.5 }, eyeR: { span: 0.5 }, mouth: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

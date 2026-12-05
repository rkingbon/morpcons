/** @mc-source  Nervous Sweat: idle ↔ sweating — a sweat drop slides down beside the temple as the smile tightens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const drop = (x, y, s = 1) => blob([[x, y - 1.8 * s, 0], [x + 1 * s, y + 0.3 * s], [x, y + 1.4 * s], [x - 1 * s, y + 0.3 * s]]);
const slide = (t) => {
  const p = (t % 1800) / 1800;
  return { y: p * 1.4, opacity: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3 };
};

export default registerMorpCon(defineMorpCon({
  name: 'face-sweat',
  title: 'Nervous Sweat',
  category: 'faces',
  tier: 'paid',
  tags: ['sweat', 'nervous', 'phew', 'stress', 'anxious', 'emoji'],
  states: ['idle', 'sweating'],
  duration: 560,
  parts: {
    head: { d: circle(11, 13, 8) },
    eyeL: { d: dot(8.3, 11.3), fill: 1 },
    eyeR: { d: dot(13.7, 11.3), fill: 1 },
    mouth: { d: lens(11, 14.8, 3, -1.6, 1.6, 0.3), sweating: { d: lens(11, 15.8, 3.6, -0.6, 0.6, 0.3) } },
    drop: { d: drop(19.6, 4, 0.4), fill: 1, opacity: 0, sweating: { d: drop(19.6, 6), opacity: 1 } },
  },
  loops: {
    sweating: (t) => ({ drop: slide(t) }),
  },
  transitions: {
    'idle>sweating': { mouth: { span: 0.5, ease: 'out' }, drop: { delay: 0.3, span: 0.7, ease: 'out' } },
    'sweating>idle': { drop: { span: 0.4 }, mouth: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));

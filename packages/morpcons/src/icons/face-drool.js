/** @mc-source  Drool: idle ↔ drooling — the eyes gaze up, the mouth falls slightly open and a drop runs from its corner. */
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
const drop = (x, y, s = 1) => blob([[x, y - 1.6 * s, 0], [x + 0.9 * s, y + 0.3 * s], [x, y + 1.3 * s], [x - 0.9 * s, y + 0.3 * s]]);
const drip = (t) => {
  const p = (t % 1600) / 1600;
  return { y: p * 1.2, opacity: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3 };
};

export default registerMorpCon(defineMorpCon({
  name: 'face-drool',
  title: 'Drool',
  category: 'faces',
  tier: 'paid',
  tags: ['drool', 'hungry', 'yummy', 'crave', 'want', 'emoji'],
  states: ['idle', 'drooling'],
  duration: 560,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, drooling: { d: dot(9.4, 8.6) } },
    eyeR: { d: dot(15, 9.5), fill: 1, drooling: { d: dot(15.4, 8.6) } },
    mouth: { d: lens(12, 14.2, 3.8, -2, 2, 0.3), drooling: { d: lens(11.5, 14, 3.3, 0, 2.6, 0.3) } },
    drop: { d: drop(14.8, 14.4, 0.3), fill: 1, opacity: 0, drooling: { d: drop(15.6, 17.4), opacity: 1 } },
  },
  loops: {
    drooling: (t) => ({ drop: drip(t) }),
  },
  transitions: {
    'idle>drooling': { eyeL: { span: 0.5 }, eyeR: { span: 0.5 }, mouth: { delay: 0.1, span: 0.5, ease: 'out' }, drop: { delay: 0.45, span: 0.55, ease: 'in' } },
    'drooling>idle': { drop: { span: 0.4 }, mouth: { delay: 0.3, span: 0.7, ease: 'outBack' }, eyeL: { delay: 0.3, span: 0.6 }, eyeR: { delay: 0.3, span: 0.6 } },
  },
}));

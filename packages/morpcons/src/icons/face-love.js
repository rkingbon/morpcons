/** @mc-source  Love: idle ↔ heart-eyes — both eye dots swell into hearts with a pop and the smile widens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
// The Like heart, scaled around its centre: a tiny one reads as an eye dot, so dot → heart is a pure morph.
const HEART = [12, 20, 12, 20, 3, 14.6, 3, 8.6, 3, 5.6, 5.4, 3.6, 8, 3.6, 9.8, 3.6, 11.2, 4.6, 12, 6, 12.8, 4.6, 14.2, 3.6, 16, 3.6, 18.6, 3.6, 21, 5.6, 21, 8.6, 21, 14.6, 12, 20, 12, 20];
const heart = (cx, cy, s) => {
  const p = HEART.map((v, i) => r2(i % 2 ? cy + (v - 11.8) * s : cx + (v - 12) * s));
  const q = (i) => `${p[i]} ${p[i + 1]}`;
  return `M ${q(0)} C ${q(2)} ${q(4)} ${q(6)} C ${q(8)} ${q(10)} ${q(12)} C ${q(14)} ${q(16)} ${q(18)} C ${q(20)} ${q(22)} ${q(24)} C ${q(26)} ${q(28)} ${q(30)} C ${q(32)} ${q(34)} ${q(36)} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'face-love',
  title: 'Love',
  category: 'faces',
  tier: 'free',
  tags: ['love', 'heart eyes', 'adore', 'crush', 'in love', 'emoji'],
  states: ['idle', 'heart-eyes'],
  duration: 480,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: heart(9, 9.5, 0.07), fill: 1, origin: [8.5, 9.5], 'heart-eyes': { d: heart(8.5, 9.3, 0.2) } },
    eyeR: { d: heart(15, 9.5, 0.07), fill: 1, origin: [15.5, 9.5], 'heart-eyes': { d: heart(15.5, 9.3, 0.2) } },
    mouth: { d: lens(12, 14.5, 3.5, -1.8, 1.8, 0.3), 'heart-eyes': { d: lens(12, 14.3, 4.3, -2.4, 2.4, 0.3) } },
  },
  transitions: {
    'idle>heart-eyes': {
      eyeL: { span: 0.7, ease: 'out', pop: 0.12 },
      eyeR: { delay: 0.08, span: 0.7, ease: 'out', pop: 0.12 },
      mouth: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
    'heart-eyes>idle': { eyeL: { span: 0.7 }, eyeR: { span: 0.7 }, mouth: { delay: 0.2, span: 0.8 } },
  },
}));

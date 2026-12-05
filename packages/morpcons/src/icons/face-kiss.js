/** @mc-source  Kiss: idle ↔ kissing — the smile puckers into a 3 and a small heart floats off to the corner. */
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
const HEART = [12, 20, 12, 20, 3, 14.6, 3, 8.6, 3, 5.6, 5.4, 3.6, 8, 3.6, 9.8, 3.6, 11.2, 4.6, 12, 6, 12.8, 4.6, 14.2, 3.6, 16, 3.6, 18.6, 3.6, 21, 5.6, 21, 8.6, 21, 14.6, 12, 20, 12, 20];
const heart = (cx, cy, s) => {
  const p = HEART.map((v, i) => r2(i % 2 ? cy + (v - 11.8) * s : cx + (v - 12) * s));
  const q = (i) => `${p[i]} ${p[i + 1]}`;
  return `M ${q(0)} C ${q(2)} ${q(4)} ${q(6)} C ${q(8)} ${q(10)} ${q(12)} C ${q(14)} ${q(16)} ${q(18)} C ${q(20)} ${q(22)} ${q(24)} C ${q(26)} ${q(28)} ${q(30)} C ${q(32)} ${q(34)} ${q(36)} Z`;
};

export default registerMorpCon(defineMorpCon({
  name: 'face-kiss',
  title: 'Kiss',
  category: 'faces',
  tier: 'paid',
  tags: ['kiss', 'love', 'smooch', 'affection', 'blow kiss', 'emoji'],
  states: ['idle', 'kissing'],
  duration: 620,
  parts: {
    head: { d: circle(10, 14, 8) },
    eyeL: { d: dot(7.2, 12), fill: 1, kissing: { d: lens(7, 12.3, 1.6, 1, -1, 0.15) } },
    eyeR: { d: dot(12.8, 12), fill: 1, kissing: { d: lens(13, 12.3, 1.6, 1, -1, 0.15) } },
    mouth: {
      d: 'M 6.8 15.6 C 7.6 17 8.8 17.9 10 17.9 C 11.2 17.9 12.4 17 13.2 15.6',
      kissing: { d: 'M 9.8 15 C 12 15 12 17 10.4 17 C 12 17 12 19 9.8 19' },
    },
    heart: { d: heart(11.5, 17, 0.05), fill: 1, opacity: 0, kissing: { d: heart(19.3, 4.8, 0.19), opacity: 1 } },
  },
  transitions: {
    'idle>kissing': {
      eyeL: { span: 0.4 }, eyeR: { span: 0.4 },
      mouth: { span: 0.45, ease: 'outBack' },
      heart: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'kissing>idle': { heart: { span: 0.4 }, mouth: { delay: 0.3, span: 0.6, ease: 'outBack' }, eyeL: { delay: 0.3, span: 0.5 }, eyeR: { delay: 0.3, span: 0.5 } },
  },
}));

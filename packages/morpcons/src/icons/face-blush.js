/** @mc-source  Blush: idle ↔ blushing — the eyes close into happy arcs and soft blush ovals fade in on the cheeks. */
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
const cheek = (x, s) => lens(x, 12.8, 1.2 * s, 0.45 * s, 0.45 * s);

export default registerMorpCon(defineMorpCon({
  name: 'face-blush',
  title: 'Blush',
  category: 'faces',
  tier: 'paid',
  tags: ['blush', 'shy', 'flattered', 'embarrassed', 'cute', 'emoji'],
  states: ['idle', 'blushing'],
  duration: 520,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, blushing: { d: lens(8.8, 9.8, 1.6, 1, -1, 0.15) } },
    eyeR: { d: dot(15, 9.5), fill: 1, blushing: { d: lens(15.2, 9.8, 1.6, 1, -1, 0.15) } },
    cheekL: { d: cheek(6.6, 0.3), fill: 1, opacity: 0, blushing: { d: cheek(6.6, 1), opacity: 0.4 } },
    cheekR: { d: cheek(17.4, 0.3), fill: 1, opacity: 0, blushing: { d: cheek(17.4, 1), opacity: 0.4 } },
    mouth: { d: lens(12, 14.2, 3.8, -2, 2, 0.3), blushing: { d: lens(12, 14.8, 2.4, -1.2, 1.2, 0.3) } },
  },
  transitions: {
    'idle>blushing': {
      eyeL: { span: 0.5 }, eyeR: { span: 0.5 }, mouth: { span: 0.6 },
      cheekL: { delay: 0.35, span: 0.65, ease: 'out' }, cheekR: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'blushing>idle': { cheekL: { span: 0.5 }, cheekR: { span: 0.5 }, eyeL: { delay: 0.3, span: 0.7 }, eyeR: { delay: 0.3, span: 0.7 }, mouth: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));

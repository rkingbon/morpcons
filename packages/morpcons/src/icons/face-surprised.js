/** @mc-source  Surprised: idle ↔ surprised — the eyes widen into rings and the smile drops into an O. */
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
const ring = (x, y) => lens(x, y, 1.5, 1.5, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'face-surprised',
  title: 'Surprised',
  category: 'faces',
  tier: 'free',
  tags: ['surprised', 'wow', 'shocked', 'amazed', 'omg', 'emoji'],
  states: ['idle', 'surprised'],
  duration: 440,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, surprised: { d: ring(8.5, 9), fill: 0 } },
    eyeR: { d: dot(15, 9.5), fill: 1, surprised: { d: ring(15.5, 9), fill: 0 } },
    mouth: { d: lens(12, 14.5, 3.5, -1.8, 1.8, 0.3), surprised: { d: lens(12, 16, 1.8, 1.8, 1.8) } },
  },
  transitions: {
    'idle>surprised': {
      head: { hop: 0.8 },
      eyeL: { span: 0.6, ease: 'outBack' }, eyeR: { span: 0.6, ease: 'outBack' },
      mouth: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'surprised>idle': { mouth: { span: 0.7 }, eyeL: { delay: 0.3, span: 0.7 }, eyeR: { delay: 0.3, span: 0.7 } },
  },
}));

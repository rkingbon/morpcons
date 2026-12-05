/** @mc-source  Laugh: idle ↔ laughing — the eyes squeeze into arcs, the smile drops open and the face bobs twice. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
// down = −up gives an open arc; t pulls the handles inwards (0 = round dot, ~0.3 = smooth mouth).
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const bob = (t) => (t < 900 ? -0.7 * Math.abs(Math.sin((t / 450) * Math.PI)) : 0);

export default registerMorpCon(defineMorpCon({
  name: 'face-laugh',
  title: 'Laugh',
  category: 'faces',
  tier: 'free',
  tags: ['laugh', 'lol', 'funny', 'haha', 'joy', 'emoji'],
  states: ['idle', 'laughing'],
  duration: 460,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, laughing: { d: lens(8.8, 10, 1.8, 1.3, -1.3, 0.15) } },
    eyeR: { d: dot(15, 9.5), fill: 1, laughing: { d: lens(15.2, 10, 1.8, 1.3, -1.3, 0.15) } },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), laughing: { d: lens(12, 13.5, 4.5, 0, 3.8, 0.3) } },
  },
  timing: { mouth: { ease: 'outBack' } },
  loops: {
    laughing: (t) => {
      const y = bob(t);
      return { head: { y }, eyeL: { y }, eyeR: { y }, mouth: { y } };
    },
  },
  transitions: {
    'idle>laughing': { eyeL: { span: 0.6 }, eyeR: { span: 0.6 }, mouth: { delay: 0.15, span: 0.85, ease: 'outBack' } },
    'laughing>idle': { mouth: { span: 0.7 }, eyeL: { delay: 0.3, span: 0.7 }, eyeR: { delay: 0.3, span: 0.7 } },
  },
}));

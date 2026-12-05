/** @mc-source  Scared: idle ↔ scared — the eyes stretch into tall rings, the mouth drops wide open and the face trembles. */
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
const jitter = (t) => 0.3 * Math.sin(t / 22);

export default registerMorpCon(defineMorpCon({
  name: 'face-scared',
  title: 'Scared',
  category: 'faces',
  tier: 'paid',
  tags: ['scared', 'fear', 'afraid', 'horror', 'frightened', 'emoji'],
  states: ['idle', 'scared'],
  duration: 480,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, scared: { d: lens(8.8, 8.6, 1.1, 1.8, 1.8), fill: 0 } },
    eyeR: { d: dot(15, 9.5), fill: 1, scared: { d: lens(15.2, 8.6, 1.1, 1.8, 1.8), fill: 0 } },
    mouth: { d: lens(12, 14.5, 3.5, -1.8, 1.8, 0.3), scared: { d: lens(12, 16.4, 3.2, 2, 2, 0.1) } },
  },
  loops: {
    scared: (t) => {
      const x = jitter(t);
      return { head: { x }, eyeL: { x }, eyeR: { x }, mouth: { x } };
    },
  },
  transitions: {
    'idle>scared': {
      eyeL: { span: 0.55, ease: 'outBack' }, eyeR: { span: 0.55, ease: 'outBack' },
      mouth: { delay: 0.15, span: 0.6, ease: 'outBack' },
    },
    'scared>idle': { mouth: { delay: 0.2, span: 0.7 }, eyeL: { delay: 0.2, span: 0.7 }, eyeR: { delay: 0.2, span: 0.7 } },
  },
}));

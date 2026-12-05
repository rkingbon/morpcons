/** @mc-source  Angel: idle ↔ halo — a halo ring descends and settles above the head as the eyes close into a soft smile. */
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
const halo = lens(12, 3.3, 4.8, 1.3, 1.3);

export default registerMorpCon(defineMorpCon({
  name: 'face-angel',
  title: 'Angel',
  category: 'faces',
  tier: 'paid',
  tags: ['angel', 'halo', 'innocent', 'good', 'blessed', 'emoji'],
  states: ['idle', 'halo'],
  duration: 620,
  parts: {
    head: { d: circle(12, 14.5, 7.5) },
    eyeL: { d: dot(9.3, 12.8), fill: 1, halo: { d: lens(9.2, 13.2, 1.5, 0.9, -0.9, 0.15) } },
    eyeR: { d: dot(14.7, 12.8), fill: 1, halo: { d: lens(14.8, 13.2, 1.5, 0.9, -0.9, 0.15) } },
    mouth: { d: lens(12, 16.5, 3, -1.6, 1.6, 0.3), halo: { d: lens(12, 16.8, 2.4, -1.1, 1.1, 0.3) } },
    halo: { d: halo, opacity: 0, y: -3, halo: { opacity: 1, y: 0 } },
  },
  loops: {
    halo: (t) => ({ halo: { y: -0.35 * Math.sin((t / 2000) * Math.PI * 2) } }),
  },
  transitions: {
    'idle>halo': {
      halo: { span: 0.75, ease: 'outBack' },
      eyeL: { delay: 0.4, span: 0.5 }, eyeR: { delay: 0.4, span: 0.5 },
      mouth: { delay: 0.5, span: 0.5 },
    },
    'halo>idle': { halo: { span: 0.6, ease: 'in' }, eyeL: { delay: 0.2, span: 0.5 }, eyeR: { delay: 0.2, span: 0.5 }, mouth: { delay: 0.3, span: 0.6 } },
  },
}));

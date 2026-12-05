/** @mc-source  Shush: idle ↔ shush — a finger rises in front of pursed lips as the eyes narrow. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const finger = rect(10.6, 12.6, 2.8, 9.4, 1.4);
const low = { y: 7, opacity: 0 };
const up = { y: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'face-shush',
  title: 'Shush',
  category: 'faces',
  tier: 'paid',
  tags: ['shush', 'quiet', 'hush', 'secret', 'silence', 'emoji'],
  states: ['idle', 'shush'],
  duration: 540,
  parts: {
    gap: { role: 'mask', d: finger, fill: 1, maskWidth: 2.2, ...low, shush: up },
    head: { d: circle(12, 12, 9), mask: 'gap' },
    eyeL: { d: dot(9, 9.5), fill: 1, shush: { d: lens(8.8, 9.8, 1.4, 0.3, 0.3) } },
    eyeR: { d: dot(15, 9.5), fill: 1, shush: { d: lens(15.2, 9.8, 1.4, 0.3, 0.3) } },
    mouth: { d: lens(12, 14.2, 3.8, -2, 2, 0.3), mask: 'gap', shush: { d: lens(12, 15.6, 2.6, 0.5, 0.5, 0.3) } },
    finger: { d: finger, ...low, shush: up },
  },
  transitions: {
    'idle>shush': {
      mouth: { span: 0.4 },
      finger: { delay: 0.15, span: 0.6, ease: 'outBack' }, gap: { delay: 0.15, span: 0.6, ease: 'outBack' },
      eyeL: { delay: 0.55, span: 0.45 }, eyeR: { delay: 0.55, span: 0.45 },
    },
    'shush>idle': { eyeL: { span: 0.4 }, eyeR: { span: 0.4 }, finger: { delay: 0.1, span: 0.6, ease: 'in' }, gap: { delay: 0.1, span: 0.6, ease: 'in' }, mouth: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));

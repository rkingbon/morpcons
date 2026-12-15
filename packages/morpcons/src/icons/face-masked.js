/** @mc-source  Medical Mask: idle ↔ masked — a mask band slides up over the lower face with loops behind the ears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Mask with a raised nose bridge and a rounded chin.
const band = 'M 5.4 12.4 L 12 10.6 L 18.6 12.4 L 18 15.6 C 16 18.8 8 18.8 6 15.6 Z';
const below = { y: 7, opacity: 0 };
const on = { y: 0, opacity: 1 };

export default registerMorpCon(defineMorpCon({
  name: 'face-masked',
  title: 'Medical Mask',
  category: 'faces',
  tier: 'paid',
  tags: ['mask', 'medical mask', 'sick', 'covid', 'protection', 'emoji'],
  states: ['idle', 'masked'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9), fill: 1, masked: { d: lens(9, 8.4, 0.9, 0.5, 0.5) } },
    eyeR: { d: dot(15, 9), fill: 1, masked: { d: lens(15, 8.4, 0.9, 0.5, 0.5) } },
    mouth: { d: 'M 8.5 14.5 C 9.8 16.8 14.2 16.8 15.5 14.5', masked: { opacity: 0 } },
    band: { d: band, ...below, masked: on },
    loopL: { d: poly([5.5, 13], [3.2, 10.6]), draw: 0, masked: { draw: 1 } },
    loopR: { d: poly([18.5, 13], [20.8, 10.6]), draw: 0, masked: { draw: 1 } },
  },
  transitions: {
    'idle>masked': {
      mouth: { span: 0.3 },
      band: { delay: 0.1, span: 0.6, ease: 'outBack' },
        eyeL: { delay: 0.5, span: 0.4 }, eyeR: { delay: 0.5, span: 0.4 },
      loopL: { delay: 0.6, span: 0.4, ease: 'out' },
      loopR: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'masked>idle': {
      loopL: { span: 0.3 }, loopR: { span: 0.3 },
        band: { delay: 0.2, span: 0.6, ease: 'in' },
      eyeL: { span: 0.4 }, eyeR: { span: 0.4 },
      mouth: { delay: 0.6, span: 0.4 },
    },
  },
}));

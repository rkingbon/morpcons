/** @mc-source  Worried: idle ↔ worried — brows tilt up in the middle and the smile wobbles down into an uneven frown. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);

export default registerMorpCon(defineMorpCon({
  name: 'face-worried',
  title: 'Worried',
  category: 'faces',
  tier: 'paid',
  tags: ['worried', 'anxious', 'concerned', 'nervous', 'uneasy', 'emoji'],
  states: ['idle', 'worried'],
  duration: 520,
  parts: {
    head: { d: circle(12, 12, 9) },
    browL: { d: line(7, 7.4, 10.3, 7.4), opacity: 0, worried: { d: line(7, 7.6, 10.3, 5.8), opacity: 1 } },
    browR: { d: line(17, 7.4, 13.7, 7.4), opacity: 0, worried: { d: line(17, 7.6, 13.7, 5.8), opacity: 1 } },
    eyeL: { d: dot(9, 9.5), fill: 1, worried: { d: dot(8.8, 10.4) } },
    eyeR: { d: dot(15, 9.5), fill: 1, worried: { d: dot(15.2, 10.4) } },
    mouth: {
      d: 'M 8 14 C 9 16 10.5 16.9 12 16.9 C 13.5 16.9 15 16 16 14',
      worried: { d: 'M 8.5 17 C 9.4 15.4 10.7 15.4 12 16.1 C 13.3 16.8 14.6 16 15.5 15.4' },
    },
  },
  transitions: {
    'idle>worried': {
      browL: { span: 0.6, ease: 'out' }, browR: { span: 0.6, ease: 'out' },
      eyeL: { span: 0.5 }, eyeR: { span: 0.5 },
      mouth: { delay: 0.2, span: 0.8, wiggle: 6 },
    },
    'worried>idle': { mouth: { span: 0.7, ease: 'outBack' }, browL: { delay: 0.2, span: 0.6 }, browR: { delay: 0.2, span: 0.6 }, eyeL: { delay: 0.2, span: 0.6 }, eyeR: { delay: 0.2, span: 0.6 } },
  },
}));

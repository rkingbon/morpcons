/** @mc-source  Confused: idle ↔ confused — the face tilts, the smile wobbles into a squiggle and a question mark draws in. */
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
const tilt = { rotate: -10 };
const O = [9.5, 14];

export default registerMorpCon(defineMorpCon({
  name: 'face-confused',
  title: 'Confused',
  category: 'faces',
  tier: 'paid',
  tags: ['confused', 'puzzled', 'unsure', 'huh', 'question', 'emoji'],
  states: ['idle', 'confused'],
  duration: 560,
  parts: {
    head: { d: circle(9.5, 14, 7.5) },
    eyeL: { d: dot(7, 12.2), fill: 1, origin: O, confused: { ...tilt, d: lens(7, 12.2, 0.9, 0.9, 0.9) } },
    eyeR: { d: dot(12, 12.2), fill: 1, origin: O, confused: { ...tilt } },
    mouth: {
      d: 'M 6.5 15.6 C 7.3 16.9 8.4 17.6 9.5 17.6 C 10.6 17.6 11.7 16.9 12.5 15.6',
      origin: O,
      confused: { ...tilt, d: 'M 6.5 17 C 7.3 15.8 8.4 15.6 9.5 16.6 C 10.6 17.6 11.7 17.4 12.5 16.2' },
    },
    hook: { d: 'M 18.2 4.2 C 18.2 1.9 21.8 1.9 21.8 4.2 C 21.8 5.8 20 5.8 20 7.2', draw: 0, confused: { draw: 1 } },
    dot: { d: lens(20, 9.6, 0.5, 0.5, 0.5), fill: 1, opacity: 0, confused: { opacity: 1 } },
  },
  transitions: {
    'idle>confused': {
      eyeL: { span: 0.6, ease: 'outBack' }, eyeR: { span: 0.6, ease: 'outBack' },
      mouth: { span: 0.6, ease: 'outBack' },
      hook: { delay: 0.35, span: 0.5, ease: 'out' },
      dot: { delay: 0.8, span: 0.2, pop: 0.5 },
    },
    'confused>idle': { dot: { span: 0.2 }, hook: { span: 0.5 }, eyeL: { delay: 0.3, span: 0.7 }, eyeR: { delay: 0.3, span: 0.7 }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));

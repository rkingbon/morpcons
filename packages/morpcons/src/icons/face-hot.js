/** @mc-source  Overheated: idle → overheated — the eyes droop shut, the mouth drops open with the tongue hanging out, and heat waves rise above the head. */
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
const wave = (x) => `M ${x} 4.8 C ${x - 1.6} 3.9 ${x + 1.6} 2.6 ${x} 1.6`;
const tongue = (y1, y2) => `M 10.6 16.6 L 10.6 ${y1} C 10.6 ${y2} 13.4 ${y2} 13.4 ${y1} L 13.4 16.6`;
const waves = { w0: 9, w1: 15 };

export default registerMorpCon(defineMorpCon({
  name: 'face-hot',
  title: 'Overheated',
  category: 'faces',
  tier: 'paid',
  tags: ['hot', 'overheated', 'heat', 'sweaty', 'summer', 'emoji'],
  states: ['idle', 'overheated'],
  duration: 560,
  parts: {
    head: { d: circle(12, 14, 7.5) },
    eyeL: { d: lens(9.3, 12, 0.6, 0.6, 0.6), fill: 1, overheated: { d: lens(9.3, 12.3, 1.5, 0, 0.9), fill: 0 } },
    eyeR: { d: lens(14.7, 12, 0.6, 0.6, 0.6), fill: 1, overheated: { d: lens(14.7, 12.3, 1.5, 0, 0.9), fill: 0 } },
    mouth: { d: lens(12, 15.5, 3, -1.6, 1.6, 0.3), overheated: { d: lens(12, 16.4, 2.8, 0.6, 0.6, 0.3) } },
    tongue: { d: tongue(16.6, 16.6), opacity: 0, overheated: { d: tongue(18, 20), opacity: 1 } },
    ...Object.fromEntries(Object.entries(waves).map(([k, x]) => [k, { d: wave(x), draw: 0, overheated: { draw: 1 } }])),
  },
  loops: {
    overheated: (t) => Object.fromEntries(Object.keys(waves).map((k, i) => [k, { y: -0.4 * Math.sin(t / 260 + i * 2) - 0.4, opacity: 0.75 + 0.25 * Math.cos(t / 260 + i * 1.3) }])),
  },
  transitions: {
    'idle>overheated': {
      eyeL: { span: 0.4 }, eyeR: { span: 0.4 },
      mouth: { delay: 0.1, span: 0.4 },
      tongue: { delay: 0.3, span: 0.6, ease: 'outBack' },
      w0: { delay: 0.4, span: 0.5, ease: 'out' }, w1: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'overheated>idle': {
      w0: { span: 0.3 }, w1: { span: 0.3 },
      tongue: { span: 0.4 }, mouth: { delay: 0.3, span: 0.5, ease: 'outBack' },
      eyeL: { delay: 0.4, span: 0.4 }, eyeR: { delay: 0.4, span: 0.4 },
    },
  },
}));

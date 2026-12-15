/** @mc-source  Nauseous: idle → nauseous — the eyes squeeze, the cheeks puff out, the mouth turns into a queasy wave and the head sways. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const wavy = (a) => `M 8.5 ${15.8} C 9.6 ${15.8 - a} 10.9 ${15.8 - a} 12 ${15.8} C 13.1 ${15.8 + a} 14.4 ${15.8 + a} 15.5 ${15.8}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-nauseous',
  title: 'Nauseous',
  category: 'faces',
  tier: 'paid',
  tags: ['nauseous', 'sick', 'gross', 'queasy', 'disgust', 'emoji'],
  states: ['idle', 'nauseous'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, nauseous: { d: lens(9, 9.8, 1.5, 0.9, -0.9), fill: 0 } },
    eyeR: { d: dot(15, 9.5), fill: 1, nauseous: { d: lens(15, 9.8, 1.5, 0.9, -0.9), fill: 0 } },
    mouth: { d: 'M 8.5 14 C 9.6 16.8 10.9 16.8 12 16.8 C 13.1 16.8 14.4 16.8 15.5 14', nauseous: { d: wavy(1.4) } },
    cheekL: { d: arc(6.2, 13.6, 1.4, 120, 240), draw: 0, nauseous: { draw: 1 } },
    cheekR: { d: arc(17.8, 13.6, 1.4, -60, 60), draw: 0, nauseous: { draw: 1 } },
  },
  loops: {
    nauseous: (t) => {
      const r = 3 * Math.sin(t / 380);
      return Object.fromEntries(['eyeL', 'eyeR', 'mouth', 'cheekL', 'cheekR'].map((k) => [k, { x: r * 0.15 }]));
    },
  },
  transitions: {
    'idle>nauseous': {
      eyeL: { span: 0.4 }, eyeR: { span: 0.4 },
      mouth: { delay: 0.2, span: 0.6, ease: 'outBack' },
      cheekL: { delay: 0.35, span: 0.45, ease: 'out' }, cheekR: { delay: 0.35, span: 0.45, ease: 'out' },
      head: { delay: 0.3, span: 0.5, pop: 0.05 },
    },
    'nauseous>idle': { cheekL: { span: 0.3 }, cheekR: { span: 0.3 }, mouth: { span: 0.5 }, eyeL: { delay: 0.3, span: 0.5 }, eyeR: { delay: 0.3, span: 0.5 } },
  },
}));

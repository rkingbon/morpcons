/** @mc-source  Sigh: idle → sighing — the eyes drop shut, the mouth purses to one side and a puff of breath blows out past the cheek. */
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
const C = [10.5, 12.5];

export default registerMorpCon(defineMorpCon({
  name: 'face-sigh',
  title: 'Sigh',
  category: 'faces',
  tier: 'paid',
  tags: ['sigh', 'exhale', 'tired', 'relief', 'frustrated', 'emoji'],
  states: ['idle', 'sighing'],
  duration: 620,
  parts: {
    head: { d: circle(C[0], C[1], 8) },
    eyeL: { d: lens(7.8, 10.5, 0.6, 0.6, 0.6), fill: 1, sighing: { d: lens(7.8, 10.8, 1.5, 0, 0.9), fill: 0 } },
    eyeR: { d: lens(13.2, 10.5, 0.6, 0.6, 0.6), fill: 1, sighing: { d: lens(13.2, 10.8, 1.5, 0, 0.9), fill: 0 } },
    mouth: { d: lens(10.5, 14.8, 3, -1.4, 1.4, 0.3), sighing: { d: lens(13.6, 15.6, 1.1, 1, 1, 0.1) } },
    p1: { d: line(20, 15, 20, 15), opacity: 0, sighing: { d: line(20, 15, 22, 14.2), opacity: 1 } },
    p2: { d: line(20, 17.6, 20, 17.6), opacity: 0, sighing: { d: line(20, 17.6, 21.8, 18.8), opacity: 1 } },
  },
  loops: {
    sighing: (t) => ({ p1: { opacity: 0.7 + 0.3 * Math.cos(t / 300) }, p2: { opacity: 0.7 + 0.3 * Math.cos(t / 300 + 1.5) } }),
  },
  transitions: {
    'idle>sighing': {
      eyeL: { span: 0.45 }, eyeR: { span: 0.45 },
      mouth: { delay: 0.15, span: 0.45, ease: 'outBack' },
      head: { delay: 0.1, span: 0.4, pop: 0.05 },
      p1: { delay: 0.45, span: 0.55, ease: 'out' }, p2: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'sighing>idle': { p1: { span: 0.3 }, p2: { span: 0.3 }, mouth: { delay: 0.2, span: 0.5, ease: 'outBack' }, eyeL: { delay: 0.35, span: 0.45 }, eyeR: { delay: 0.35, span: 0.45 } },
  },
}));

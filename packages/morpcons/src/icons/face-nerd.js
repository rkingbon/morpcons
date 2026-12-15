/** @mc-source  Nerd: idle → glasses — round glasses slide down onto the eyes and two buck teeth pop out under the smile. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const glasses = `${circle(8.6, 10, 2.6)} ${circle(15.4, 10, 2.6)} ${line(11.2, 10, 12.8, 10)}`;
const teeth = `${rect(10.6, 16.2, 2.8, 2.4, 0.5)} ${line(12, 16.2, 12, 18.6)}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-nerd',
  title: 'Nerd',
  category: 'faces',
  tier: 'paid',
  tags: ['nerd', 'geek', 'smart', 'glasses', 'study', 'emoji'],
  states: ['idle', 'glasses'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(8.6, 10), fill: 1 },
    eyeR: { d: dot(15.4, 10), fill: 1 },
    glasses: { d: glasses, opacity: 0, y: -6, glasses: { opacity: 1, y: 0 } },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), glasses: { d: lens(12, 14.6, 4, -1.4, 1.4, 0.3) } },
    teeth: { d: teeth, origin: [12, 16.2], scale: 0, opacity: 0, glasses: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>glasses': {
      glasses: { span: 0.6, ease: 'outBack' },
      mouth: { delay: 0.35, span: 0.35 },
      teeth: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'glasses>idle': { teeth: { span: 0.35 }, mouth: { delay: 0.25, span: 0.4, ease: 'outBack' }, glasses: { delay: 0.3, span: 0.7, ease: 'in' } },
  },
}));

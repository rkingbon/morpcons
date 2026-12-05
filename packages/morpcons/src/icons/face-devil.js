/** @mc-source  Devil: idle ↔ horns — two little horns pop up from the head, the brows slant and the grin turns sly. */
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
// Horns rise from the head outline (centre 12,14 r 8) to sharp tips at the top corners.
const hornL = 'M 5.1 10 C 3.8 8 3.6 5.8 4.2 3.6 C 5.8 5.2 7.2 6 8.6 6.8';
const hornR = 'M 18.9 10 C 20.2 8 20.4 5.8 19.8 3.6 C 18.2 5.2 16.8 6 15.4 6.8';

export default registerMorpCon(defineMorpCon({
  name: 'face-devil',
  title: 'Devil',
  category: 'faces',
  tier: 'paid',
  tags: ['devil', 'mischief', 'evil', 'naughty', 'horns', 'emoji'],
  states: ['idle', 'horns'],
  duration: 520,
  parts: {
    head: { d: circle(12, 14, 8) },
    hornL: { d: hornL, origin: [6.8, 8.6], scale: 0, opacity: 0, horns: { scale: 1, opacity: 1 } },
    hornR: { d: hornR, origin: [17.2, 8.6], scale: 0, opacity: 0, horns: { scale: 1, opacity: 1 } },
    browL: { d: line(7.8, 10.2, 10.6, 10.2), opacity: 0, horns: { d: line(7.8, 10, 10.6, 11.4), opacity: 1 } },
    browR: { d: line(16.2, 10.2, 13.4, 10.2), opacity: 0, horns: { d: line(16.2, 10, 13.4, 11.4), opacity: 1 } },
    eyeL: { d: dot(9.2, 12.4), fill: 1, horns: { d: dot(9.3, 13.4) } },
    eyeR: { d: dot(14.8, 12.4), fill: 1, horns: { d: dot(14.7, 13.4) } },
    mouth: { d: 'M 8.5 16.2 C 9.6 18.6 14.4 18.6 15.5 16.2', horns: { d: 'M 7.8 15.6 C 9.4 19.4 14.6 19.4 16.2 15.6' } },
  },
  transitions: {
    'idle>horns': {
      hornL: { span: 0.6, ease: 'outBack' }, hornR: { delay: 0.1, span: 0.6, ease: 'outBack' },
      browL: { delay: 0.3, span: 0.5 }, browR: { delay: 0.3, span: 0.5 },
      eyeL: { delay: 0.3, span: 0.5 }, eyeR: { delay: 0.3, span: 0.5 },
      mouth: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'horns>idle': { hornL: { span: 0.5, ease: 'in' }, hornR: { span: 0.5, ease: 'in' }, browL: { span: 0.5 }, browR: { span: 0.5 }, eyeL: { delay: 0.2, span: 0.6 }, eyeR: { delay: 0.2, span: 0.6 }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));

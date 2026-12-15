/** @mc-source  Facepalm: idle → facepalm — a palm swings up over the eyes as the head tilts down and the smile flattens. */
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
const palm = rect(4, 6.5, 15, 5.5, 2.75);
const lines = `${line(9, 6.5, 9, 9)} ${line(13, 6.5, 13, 9)}`;
const away = { opacity: 0, y: 12, rotate: 35 };
const on = { opacity: 1, y: 0, rotate: -8 };
const tilt = { rotate: -8 };

export default registerMorpCon(defineMorpCon({
  name: 'facepalm',
  title: 'Facepalm',
  category: 'faces',
  tier: 'paid',
  tags: ['facepalm', 'ugh', 'oops', 'embarrassed', 'mistake', 'emoji'],
  states: ['idle', 'facepalm'],
  duration: 560,
  parts: {
    cut: { role: 'mask', d: palm, fill: 1, origin: [12, 12], ...away, facepalm: on },
    head: { d: circle(12, 12, 9), mask: 'cut', facepalm: tilt },
    eyeL: { d: dot(9, 9.5), fill: 1, mask: 'cut', facepalm: tilt },
    eyeR: { d: dot(15, 9.5), fill: 1, mask: 'cut', facepalm: tilt },
    mouth: { d: lens(12, 14.5, 4, -2.2, 2.2, 0.3), facepalm: { d: lens(12, 16, 3, 0.4, -0.4, 0.3), ...tilt } },
    palm: { d: palm, origin: [12, 12], ...away, facepalm: on },
    fingers: { d: lines, origin: [12, 12], ...away, facepalm: on },
  },
  transitions: {
    'idle>facepalm': {
      cut: { span: 0.6, ease: 'outBack' }, palm: { span: 0.6, ease: 'outBack' }, fingers: { span: 0.6, ease: 'outBack' },
      head: { delay: 0.35, span: 0.5 }, eyeL: { delay: 0.35, span: 0.5 }, eyeR: { delay: 0.35, span: 0.5 },
      mouth: { delay: 0.35, span: 0.5 },
    },
    'facepalm>idle': {
      cut: { span: 0.6, ease: 'in' }, palm: { span: 0.6, ease: 'in' }, fingers: { span: 0.6, ease: 'in' },
      head: { span: 0.6 }, eyeL: { span: 0.6 }, eyeR: { span: 0.6 }, mouth: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
  },
}));

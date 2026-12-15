/** @mc-source  Shrug: idle → shrugging — the shoulders lift, both hands flip up palm-open at the sides and the brows rise. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);

export default registerMorpCon(defineMorpCon({
  name: 'shrug',
  title: 'Shrug',
  category: 'faces',
  tier: 'paid',
  tags: ['shrug', 'dunno', 'whatever', 'unsure', 'idk', 'emoji'],
  states: ['idle', 'shrugging'],
  duration: 560,
  parts: {
    head: { d: circle(12, 8.5, 5.5), shrugging: { y: 0.5 } },
    eyeL: { d: dot(10, 8), fill: 1, shrugging: { y: 0.5 } },
    eyeR: { d: dot(14, 8), fill: 1, shrugging: { y: 0.5 } },
    browL: { d: line(9, 5.8, 11, 5.8), draw: 0, shrugging: { d: line(9, 5.2, 11, 4.8), draw: 1 } },
    mouth: { d: lens(12, 10.6, 1.8, -0.7, 0.7, 0.3), shrugging: { d: lens(12, 11.3, 1.6, 0.25, -0.25, 0.3) } },
    body: { d: 'M 6 21.5 C 6 18 8.5 17 12 17 C 15.5 17 18 18 18 21.5', shrugging: { d: 'M 6 21.5 C 6 17 8.5 16 12 16 C 15.5 16 18 17 18 21.5' } },
    armL: { d: poly([6.5, 18.5], [4.5, 20.5], [4.5, 21.5]), shrugging: { d: poly([6.5, 17.5], [3.5, 18], [2.5, 14.5]) } },
    armR: { d: poly([17.5, 18.5], [19.5, 20.5], [19.5, 21.5]), shrugging: { d: poly([17.5, 17.5], [20.5, 18], [21.5, 14.5]) } },
  },
  transitions: {
    'idle>shrugging': {
      body: { span: 0.5, ease: 'outBack' },
      armL: { delay: 0.1, span: 0.6, ease: 'outBack' }, armR: { delay: 0.1, span: 0.6, ease: 'outBack' },
      head: { span: 0.5, ease: 'outBack' }, eyeL: { span: 0.5, ease: 'outBack' }, eyeR: { span: 0.5, ease: 'outBack' },
      browL: { delay: 0.4, span: 0.4, ease: 'out' }, mouth: { delay: 0.35, span: 0.45 },
    },
    'shrugging>idle': { browL: { span: 0.3 }, mouth: { span: 0.4 }, armL: { delay: 0.1, span: 0.6 }, armR: { delay: 0.1, span: 0.6 }, body: { delay: 0.3, span: 0.6 }, head: { delay: 0.3, span: 0.6 }, eyeL: { delay: 0.3, span: 0.6 }, eyeR: { delay: 0.3, span: 0.6 } },
  },
}));

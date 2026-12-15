/** @mc-source  Melting Face: solid → melting — the lower half of the face sags and spreads into a puddle while the eyes and smile slide down with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const solid = ellipsePts(12, 12, 9, 9, 16);
const melted = [[12, 3], [15.4, 3.7], [18.3, 5.6], [20, 8.8], [20.2, 12.6], [19.3, 16.2], [21.3, 20], [17, 20.6], [12, 20.6], [7, 20.6], [2.7, 20], [4.7, 16.2], [3.8, 12.6], [4, 8.8], [5.7, 5.6], [8.6, 3.7]];

export default registerMorpCon(defineMorpCon({
  name: 'face-melt',
  title: 'Melting Face',
  category: 'faces',
  tier: 'paid',
  tags: ['melting', 'embarrassed', 'hot', 'overwhelmed', 'dissolve', 'emoji'],
  states: ['solid', 'melting'],
  duration: 700,
  parts: {
    head: { d: blob(solid), melting: { d: blob(melted) } },
    eyeL: { d: dot(9, 9.5), fill: 1, melting: { d: lens(8.8, 11.2, 0.7, 0.9, 0.9) } },
    eyeR: { d: dot(15, 9.5), fill: 1, melting: { d: lens(15.2, 12, 0.7, 0.9, 0.9) } },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), melting: { d: lens(12.5, 16.4, 3.8, -1.3, 1.3, 0.3) } },
  },
  transitions: {
    'solid>melting': {
      head: { span: 0.9, ease: 'inOut' },
      eyeL: { delay: 0.2, span: 0.7, ease: 'inOut' }, eyeR: { delay: 0.3, span: 0.7, ease: 'inOut' },
      mouth: { delay: 0.25, span: 0.7, ease: 'inOut' },
    },
    'melting>solid': { head: { span: 0.8, ease: 'outBack' }, eyeL: { span: 0.7, ease: 'outBack' }, eyeR: { span: 0.7, ease: 'outBack' }, mouth: { delay: 0.1, span: 0.7, ease: 'outBack' } },
  },
}));

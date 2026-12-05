/** @mc-source  Wink: open ↔ wink — the right eye closes into an arc as that side of the smile lifts. */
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

export default registerMorpCon(defineMorpCon({
  name: 'face-wink',
  title: 'Wink',
  category: 'faces',
  tier: 'free',
  tags: ['wink', 'flirt', 'joke', 'playful', 'cheeky', 'emoji'],
  states: ['open', 'wink'],
  duration: 420,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1 },
    eyeR: { d: dot(15, 9.5), fill: 1, wink: { d: lens(15.2, 10, 1.8, 1.1, -1.1, 0.15) } },
    mouth: {
      d: 'M 8 14 C 9.2 16.9 14.8 16.9 16 14',
      wink: { d: 'M 8 14.6 C 9.6 17.2 14.8 17 16.6 13.2' },
    },
  },
  transitions: {
    'open>wink': { eyeR: { span: 0.55, ease: 'in' }, mouth: { delay: 0.25, span: 0.75, ease: 'outBack' } },
    'wink>open': { mouth: { span: 0.7 }, eyeR: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));

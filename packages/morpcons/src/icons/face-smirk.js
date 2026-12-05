/** @mc-source  Smirk: neutral ↔ smirk — one corner of the mouth pulls up and the eyes drop to half-lids. */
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
// Half-lidded eye: flat top, round bottom (filled).
const lid = (x, y) => lens(x, y, 1.5, 0, 1);

export default registerMorpCon(defineMorpCon({
  name: 'face-smirk',
  title: 'Smirk',
  category: 'faces',
  tier: 'paid',
  tags: ['smirk', 'sly', 'smug', 'knowing', 'flirt', 'emoji'],
  states: ['neutral', 'smirk'],
  duration: 480,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.8), fill: 1, smirk: { d: lid(8.8, 9.6) } },
    eyeR: { d: dot(15, 9.8), fill: 1, smirk: { d: lid(15.2, 9.6) } },
    mouth: { d: 'M 8.5 15.5 C 10.5 15.5 13.5 15.5 15.5 15.5', smirk: { d: 'M 8.5 16 C 11 16.8 14.2 16.4 16.2 13.8' } },
  },
  transitions: {
    'neutral>smirk': { mouth: { span: 0.6, ease: 'out' }, eyeL: { delay: 0.3, span: 0.6 }, eyeR: { delay: 0.3, span: 0.6 } },
    'smirk>neutral': { eyeL: { span: 0.5 }, eyeR: { span: 0.5 }, mouth: { delay: 0.25, span: 0.75 } },
  },
}));

/** @mc-source  Zipped Mouth: open ↔ zipped — the smile flattens and a zipper pull slides across, stitching teeth behind it. */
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
const teeth = `${line(9.5, 14, 9.5, 17)} ${line(13, 14, 13, 17)}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-zip',
  title: 'Zipped Mouth',
  category: 'faces',
  tier: 'paid',
  tags: ['zip it', 'secret', 'quiet', 'no comment', 'silence', 'emoji'],
  states: ['open', 'zipped'],
  duration: 600,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1 },
    eyeR: { d: dot(15, 9.5), fill: 1 },
    mouth: { d: lens(12, 14.2, 4, -2.2, 2.2, 0.3), zipped: { d: lens(12, 15.5, 5, 0, 0, 0.3) } },
    teeth: { d: teeth, draw: 0, zipped: { draw: 1 } },
    pull: { d: circle(17, 15.5, 0.9), fill: 1, x: -10, opacity: 0, zipped: { x: 0, opacity: 1 } },
  },
  transitions: {
    'open>zipped': {
      mouth: { span: 0.35 },
      pull: { delay: 0.3, span: 0.7, ease: 'inOut' },
      teeth: { delay: 0.35, span: 0.55, ease: 'linear' },
    },
    'zipped>open': { pull: { span: 0.6, ease: 'inOut' }, teeth: { span: 0.5 }, mouth: { delay: 0.5, span: 0.5, ease: 'outBack' } },
  },
}));

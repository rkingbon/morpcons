/** @mc-source  Relieved: tense → relieved — the knitted brows relax and lift, the eyes close into soft arcs, the mouth eases into a smile and a breath puffs out. */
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

export default registerMorpCon(defineMorpCon({
  name: 'face-relieved',
  title: 'Relieved',
  category: 'faces',
  tier: 'paid',
  tags: ['relieved', 'phew', 'calm', 'relaxed', 'content', 'emoji'],
  states: ['tense', 'relieved'],
  duration: 640,
  parts: {
    head: { d: circle(12, 12, 9) },
    browL: { d: line(6.8, 7, 10, 8.2), relieved: { d: line(6.8, 6.4, 10, 6.4) } },
    browR: { d: line(17.2, 7, 14, 8.2), relieved: { d: line(17.2, 6.4, 14, 6.4) } },
    eyeL: { d: lens(8.5, 10.5, 0.6, 0.6, 0.6), fill: 1, relieved: { d: lens(8.5, 10.4, 1.6, -0.9, 0.9), fill: 0 } },
    eyeR: { d: lens(15.5, 10.5, 0.6, 0.6, 0.6), fill: 1, relieved: { d: lens(15.5, 10.4, 1.6, -0.9, 0.9), fill: 0 } },
    mouth: { d: lens(12, 15.5, 3, 0, 0, 0.3), relieved: { d: lens(12, 14.8, 3.3, -1.4, 1.4, 0.3) } },
    puff: { d: circle(18.6, 18.6, 1.1), fill: 1, opacity: 0, relieved: { x: 2.2, y: 1.4 } },
  },
  transitions: {
    'tense>relieved': {
      browL: { span: 0.5, ease: 'out' }, browR: { span: 0.5, ease: 'out' },
      eyeL: { delay: 0.2, span: 0.5 }, eyeR: { delay: 0.2, span: 0.5 },
      mouth: { delay: 0.35, span: 0.55, ease: 'outBack' },
      puff: { delay: 0.45, span: 0.55, ease: 'out', flash: 1 },
    },
    'relieved>tense': { mouth: { span: 0.4 }, eyeL: { delay: 0.1, span: 0.4 }, eyeR: { delay: 0.1, span: 0.4 }, browL: { delay: 0.35, span: 0.5, ease: 'outBack' }, browR: { delay: 0.35, span: 0.5, ease: 'outBack' }, puff: { span: 0.01 } },
  },
}));

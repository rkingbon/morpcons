/** @mc-source  Upside Down: upright ↔ flipped — the whole face turns over, ending with the smile on top. */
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
const flip = { rotate: 180 };

export default registerMorpCon(defineMorpCon({
  name: 'face-upside-down',
  title: 'Upside Down',
  category: 'faces',
  tier: 'paid',
  tags: ['upside down', 'silly', 'ironic', 'sarcasm', 'flip', 'emoji'],
  states: ['upright', 'flipped'],
  duration: 640,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, flipped: flip },
    eyeR: { d: dot(15, 9.5), fill: 1, flipped: flip },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), flipped: flip },
  },
  timing: { eyeL: { ease: 'outBack' }, eyeR: { ease: 'outBack' }, mouth: { ease: 'outBack' }, head: { hop: 0 } },
  transitions: {
    'upright>flipped': { eyeL: { span: 0.9, ease: 'outBack' }, eyeR: { span: 0.9, ease: 'outBack' }, mouth: { span: 0.9, ease: 'outBack' }, head: { span: 0.9, hop: 0.8 } },
    'flipped>upright': { eyeL: { span: 0.9, ease: 'outBack' }, eyeR: { span: 0.9, ease: 'outBack' }, mouth: { span: 0.9, ease: 'outBack' }, head: { span: 0.9, hop: 0.8 } },
  },
}));

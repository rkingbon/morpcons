/** @mc-source  Angry: calm ↔ angry — the brows slam down into a V and the smile tightens into a flat frown. */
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
const all = (o) => ({ head: o, eyeL: o, eyeR: o, mouth: o });

export default registerMorpCon(defineMorpCon({
  name: 'face-angry',
  title: 'Angry',
  category: 'faces',
  tier: 'free',
  tags: ['angry', 'mad', 'annoyed', 'rage', 'frustrated', 'emoji'],
  states: ['calm', 'angry'],
  duration: 440,
  parts: {
    head: { d: circle(12, 12, 9) },
    browL: { d: line(7, 5, 10.5, 5.6), opacity: 0, angry: { d: line(7, 6.4, 10.5, 8.2), opacity: 1 } },
    browR: { d: line(17, 5, 13.5, 5.6), opacity: 0, angry: { d: line(17, 6.4, 13.5, 8.2), opacity: 1 } },
    eyeL: { d: dot(8.8, 10), fill: 1, angry: { d: dot(8.8, 11) } },
    eyeR: { d: dot(15.2, 10), fill: 1, angry: { d: dot(15.2, 11) } },
    mouth: { d: lens(12, 14.5, 3.5, -1.8, 1.8, 0.3), angry: { d: lens(12, 16.3, 3, 0.7, -0.7, 0.3) } },
  },
  transitions: {
    'calm>angry': { ...all({ shake: 0.7 }), browL: { ease: 'out', shake: 0.7 }, browR: { ease: 'out', shake: 0.7 } },
    'angry>calm': { browL: { span: 0.5 }, browR: { span: 0.5 }, mouth: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));

/** @mc-source  Crying: sad ↔ crying — the frown deepens and tears roll from both eyes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
const tear = (x, y, s = 1) => blob([[x, y - 1.6 * s, 0], [x + 0.85 * s, y + 0.3 * s], [x, y + 1.2 * s], [x - 0.85 * s, y + 0.3 * s]]);
const fall = (t, off) => {
  const p = ((t + off) % 1400) / 1400;
  return { y: p * 1.4, opacity: p < 0.75 ? 1 : 1 - (p - 0.75) * 4 };
};

export default registerMorpCon(defineMorpCon({
  name: 'face-cry',
  title: 'Crying',
  category: 'faces',
  tier: 'free',
  tags: ['cry', 'crying', 'tears', 'sad', 'upset', 'emoji'],
  states: ['sad', 'crying'],
  duration: 520,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1 },
    eyeR: { d: dot(15, 9.5), fill: 1 },
    mouth: { d: lens(12, 16, 3, 1, -1, 0.3), crying: { d: lens(12, 17.2, 2.5, 1.8, -1.8, 0.3) } },
    tearL: { d: tear(7.8, 11, 0.3), fill: 1, opacity: 0, crying: { d: tear(7.5, 13.4, 0.75), opacity: 1 } },
    tearR: { d: tear(16.2, 11, 0.3), fill: 1, opacity: 0, crying: { d: tear(16.5, 13.4, 0.75), opacity: 1 } },
  },
  loops: {
    crying: (t) => ({ tearL: fall(t, 0), tearR: fall(t, 700) }),
  },
  transitions: {
    'sad>crying': { mouth: { span: 0.6, ease: 'outBack' }, tearL: { delay: 0.3, span: 0.7, ease: 'out' }, tearR: { delay: 0.4, span: 0.6, ease: 'out' } },
    'crying>sad': { tearL: { span: 0.5 }, tearR: { span: 0.5 }, mouth: { delay: 0.3, span: 0.7 } },
  },
}));

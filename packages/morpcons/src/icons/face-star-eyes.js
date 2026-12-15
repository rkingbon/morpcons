/** @mc-source  Star Struck: idle → star-eyes — the eye dots spin open into stars and the smile widens into a grin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

const r2 = (v) => Math.round(v * 100) / 100;
// Two cubic arcs between (cx − w, cy) and (cx + w, cy): `up` lifts the top edge, `down` drops the bottom one.
const lens = (cx, cy, w, up, down = -up, t = 0) => {
  const a = r2(cx - w), b = r2(cx + w), ia = r2(cx - w * (1 - t)), ib = r2(cx + w * (1 - t));
  const top = r2(cy - (up * 4) / 3), bot = r2(cy + (down * 4) / 3);
  return `M ${a} ${r2(cy)} C ${ia} ${top} ${ib} ${top} ${b} ${r2(cy)} C ${ib} ${bot} ${ia} ${bot} ${a} ${r2(cy)} Z`;
};
const dot = (x, y) => lens(x, y, 0.6, 0.6, 0.6);
// Five-point star (10 corners); with R = r it is a small round dot.
const star = (cx, cy, R, r) => polygon(...Array.from({ length: 10 }, (_, i) => polar(cx, cy, i % 2 ? r : R, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'face-star-eyes',
  title: 'Star Struck',
  category: 'faces',
  tier: 'paid',
  tags: ['star struck', 'amazed', 'excited', 'fan', 'wow', 'emoji'],
  states: ['idle', 'star-eyes'],
  duration: 560,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: star(8.6, 9.5, 0.75, 0.75), fill: 1, origin: [8.6, 9.5], 'star-eyes': { d: star(8.6, 9.6, 2.2, 0.95), rotate: 144 } },
    eyeR: { d: star(15.4, 9.5, 0.75, 0.75), fill: 1, origin: [15.4, 9.5], 'star-eyes': { d: star(15.4, 9.6, 2.2, 0.95), rotate: 144 } },
    mouth: { d: lens(12, 14, 4, -2.2, 2.2, 0.3), 'star-eyes': { d: lens(12, 14, 4.2, 0, 2.6, 0.15) } },
  },
  transitions: {
    'idle>star-eyes': {
      eyeL: { span: 0.75, ease: 'outBack', pop: 0.2 }, eyeR: { delay: 0.08, span: 0.75, ease: 'outBack', pop: 0.2 },
      mouth: { delay: 0.3, span: 0.6, ease: 'outBack' },
    },
    'star-eyes>idle': { mouth: { span: 0.5 }, eyeL: { delay: 0.2, span: 0.7 }, eyeR: { delay: 0.25, span: 0.7 } },
  },
}));

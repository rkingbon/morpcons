/** @mc-source  Cool: idle ↔ sunglasses — dark shades slide down onto the eyes and the smile turns into a smirk. */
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
// The bar runs edge to edge of the head (the arms), with two filled lenses hanging under it.
const shades = `${line(3.5, 9, 20.5, 9)} ${lens(8.2, 9, 3, 0, 2.8, 0.2)} ${lens(15.8, 9, 3, 0, 2.8, 0.2)}`;

export default registerMorpCon(defineMorpCon({
  name: 'face-cool',
  title: 'Cool',
  category: 'faces',
  tier: 'free',
  tags: ['cool', 'sunglasses', 'chill', 'confident', 'swag', 'emoji'],
  states: ['idle', 'sunglasses'],
  duration: 520,
  parts: {
    head: { d: circle(12, 12, 9) },
    eyeL: { d: dot(9, 9.5), fill: 1, sunglasses: { opacity: 0 } },
    eyeR: { d: dot(15, 9.5), fill: 1, sunglasses: { opacity: 0 } },
    shades: { d: shades, fill: 1, opacity: 0, y: -6, sunglasses: { opacity: 1, y: 0 } },
    mouth: { d: 'M 8 14 C 9.2 16.9 14.8 16.9 16 14', sunglasses: { d: 'M 8.5 15.6 C 10.5 17 14.2 16.6 16.2 14.2' } },
  },
  transitions: {
    'idle>sunglasses': {
      shades: { span: 0.7, ease: 'outBack' },
      eyeL: { delay: 0.5, span: 0.2 }, eyeR: { delay: 0.5, span: 0.2 },
      mouth: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'sunglasses>idle': {
      mouth: { span: 0.4 },
      eyeL: { delay: 0.15, span: 0.2 }, eyeR: { delay: 0.15, span: 0.2 },
      shades: { delay: 0.1, span: 0.7, ease: 'in' },
    },
  },
}));

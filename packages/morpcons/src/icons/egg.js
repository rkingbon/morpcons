/** @mc-source  Egg: raw ↔ fried — a crack flashes across the shell, then the outline spreads into a wavy fried egg and the yolk pops up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, poly, polar } from '../shapes.js';

// Fried: a wavy splat, 12 points alternating out / in.
const radii = [9, 7.6, 8.6, 7.4, 9.2, 7.8, 8.8, 7.3, 9, 7.7, 8.4, 7.5];
const fried = radii.map((r, i) => polar(12, 12, r, -90 + i * 30));
// Raw: an upright egg, narrower at the top, same 12 points, lined up with the splat.
const raw = align(
  ellipsePts(12, 12.5, 6.5, 8.5, 12).map(([x, y]) => [12 + (x - 12) * (y < 12.5 ? 0.86 : 1), y]),
  fried,
);

export default registerMorpCon(defineMorpCon({
  name: 'egg',
  title: 'Egg',
  category: 'food',
  tier: 'paid',
  tags: ['egg', 'breakfast', 'fried', 'protein', 'cook'],
  states: ['raw', 'fried'],
  duration: 640,
  parts: {
    white: { d: blob(raw), fried: { d: blob(fried) } },
    crack: { d: poly([7, 11.5], [9.2, 13.2], [11, 11], [13.2, 13.4], [15, 11.2], [17, 12.8]), opacity: 0 },
    yolk: { d: circle(11, 11, 3), scale: 0, origin: [11, 11], fried: { scale: 1 } },
  },
  transitions: {
    'raw>fried': {
      crack: { span: 0.4, flash: 1 },
      white: { delay: 0.3, span: 0.7, ease: 'spring' },
      yolk: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'fried>raw': {
      yolk: { span: 0.35 },
      white: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));

/** @mc-source  Gluten Free: off ↔ on — a slash draws across the badge, cutting a clean gap through the wheat ear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const slash = line(5.5, 5.5, 18.5, 18.5);
const cut = { mask: 'gap' };
// wheat ear: V-shaped grain pairs angled up from the stem
const vee = (y) => `M 9.4 ${y - 1.4} L 12 ${y + 1} L 14.6 ${y - 1.4}`;
// The ear is turned 45° so it lies across the slash: the slash only cuts the stem, never the grains.
const TILT = { rotate: 45, origin: [12, 12] };

export default registerMorpCon(defineMorpCon({
  name: 'gluten-free',
  title: 'Gluten Free',
  category: 'food',
  tier: 'paid',
  tags: ['gluten', 'free', 'wheat', 'allergen', 'diet'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    badge: { d: circle(12, 12, 9), ...cut },
    gap: { role: 'mask', d: slash, maskWidth: 3, draw: 0, on: { draw: 1 } },
    stem: { d: line(12, 19, 12, 4.6), ...TILT, ...cut },
    grains: { d: [6.4, 9, 11.6].map(vee).join(' '), ...TILT, ...cut },
    slash: { d: slash, draw: 0, on: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
}));

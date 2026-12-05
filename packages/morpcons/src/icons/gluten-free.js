/** @mc-source  Gluten Free: off ↔ on — a slash draws across the wheat ear, cutting a clean gap through it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const cut = { mask: 'gap' };
// A large wheat ear: stem plus three V grain pairs, then a masked slash in the eye-off style.
const vee = (y) => `M 7.6 ${y - 2} L 12 ${y + 1.4} L 16.4 ${y - 2}`;

export default registerMorpCon(defineMorpCon({
  name: 'gluten-free',
  title: 'Gluten Free',
  category: 'food',
  tier: 'paid',
  tags: ['gluten', 'free', 'wheat', 'allergen', 'diet'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 0, on: { draw: 1 } },
    stem: { d: line(12, 21, 12, 3), ...cut },
    grains: { d: [6.6, 10.8, 15].map(vee).join(' '), ...cut },
    slash: { d: slash, draw: 0, on: { draw: 1 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
}));

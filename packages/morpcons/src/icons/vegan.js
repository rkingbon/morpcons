/** @mc-source  Vegan: off ↔ on — the leaf in the badge fills in with a pop and its vein cuts through from the stem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const leaf = 'M 8 16.5 C 7.3 10.5 10.5 7 16.5 6.5 C 16.2 12.5 13 16.8 8 16.5 Z';
const vein = line(9, 15.5, 13, 11.3);

export default registerMorpCon(defineMorpCon({
  name: 'vegan',
  title: 'Vegan',
  category: 'food',
  tier: 'paid',
  tags: ['vegan', 'vegetarian', 'plant-based', 'diet', 'label'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    badge: { d: circle(12, 12, 9.5) },
    veinCut: { role: 'mask', d: vein, maskWidth: 1.5, draw: 0, on: { draw: 1 } },
    leaf: { d: leaf, mask: 'veinCut', origin: [12.5, 12], on: { fill: 1 } },
    stem: { d: line(6.5, 18, 8, 16.5) },
  },
  transitions: {
    'off>on': {
      leaf: { span: 0.55, pop: 0.12, ease: 'out' },
      stem: { span: 0.55, pop: 0.12 },
      veinCut: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>off': {
      veinCut: { span: 0.4 },
      leaf: { delay: 0.2, span: 0.8 },
    },
  },
}));

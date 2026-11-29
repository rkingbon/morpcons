/** @mc-source  Leaf: off ↔ eco — the leaf fills with a pop and its vein draws through from the stem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const leaf = 'M 5.5 18.5 C 4.5 10.5 9.5 4.5 20 4 C 19.5 14.5 13.5 19.5 5.5 18.5 Z';
const vein = line(5.5, 18.5, 14.5, 9.5);

export default registerMorpCon(defineMorpCon({
  name: 'leaf',
  title: 'Eco',
  category: 'weather',
  tier: 'paid',
  tags: ['leaf', 'eco', 'green', 'nature', 'sustainable', 'environment', 'plant', 'energy saving'],
  states: ['off', 'eco'],
  duration: 560,
  parts: {
    veinCut: { role: 'mask', d: vein, draw: 0, eco: { draw: 1 } },
    leaf: { d: leaf, mask: 'veinCut', origin: [12, 12], eco: { fill: 1 } },
    stem: { d: line(3, 21, 5.5, 18.5) },
  },
  transitions: {
    'off>eco': { leaf: { span: 0.55, pop: 0.12, ease: 'out' }, stem: { span: 0.55, pop: 0.12 }, veinCut: { delay: 0.4, span: 0.6, ease: 'out' } },
    'eco>off': { veinCut: { span: 0.4 }, leaf: { delay: 0.2, span: 0.8 } },
  },
}));

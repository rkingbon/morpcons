/** @mc-source  Garden Bed: empty ↔ planted — the seeds in the soil send up sprouts one after another along the row. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon } from '../shapes.js';

const sprouts = [[6, 10.5], [12, 7], [18, 10.5]]; // x, leaf-fork y
const BASE = 15.5;

export default registerMorpCon(defineMorpCon({
  name: 'garden',
  title: 'Garden Bed',
  category: 'outdoors',
  tier: 'paid',
  tags: ['garden', 'bed', 'plant', 'vegetables', 'grow'],
  states: ['empty', 'planted'],
  duration: 600,
  parts: {
    bed: { d: polygon([3, BASE], [21, BASE], [19.5, 21], [4.5, 21]) },
    ...Object.fromEntries(sprouts.flatMap(([x, y], i) => [
      [`seed${i}`, { d: circle(x, 18.2, 0.8), fill: 1, opacity: 1, planted: { opacity: 0 } }],
      [`stem${i}`, { d: line(x, BASE, x, y), draw: 0, planted: { draw: 1 } }],
      [`leaf${i}`, { d: poly([x - 2.3, y - 2.7], [x, y], [x + 2.3, y - 2.7]), draw: 0, planted: { draw: 1 } }],
    ])),
  },
  transitions: {
    'empty>planted': Object.fromEntries(sprouts.flatMap((_, i) => [
      [`seed${i}`, { delay: i * 0.15, span: 0.25 }],
      [`stem${i}`, { delay: 0.1 + i * 0.15, span: 0.4, ease: 'out' }],
      [`leaf${i}`, { delay: 0.35 + i * 0.15, span: 0.35, ease: 'outBack' }],
    ])),
    'planted>empty': Object.fromEntries(sprouts.flatMap((_, i) => [
      [`leaf${2 - i}`, { delay: i * 0.12, span: 0.3, ease: 'in' }],
      [`stem${2 - i}`, { delay: 0.1 + i * 0.12, span: 0.35, ease: 'in' }],
      [`seed${i}`, { delay: 0.5 + i * 0.1, span: 0.3 }],
    ])),
  },
}));

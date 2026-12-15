/** @mc-source  Floor Picker: ground → first → second — stacked level plates highlight one floor higher each step. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

// Flat isometric plate centred at y; plates never overlap.
const plate = (y) => polygon([4, y], [12, y - 2.6], [20, y], [12, y + 2.6]);
const lit = { fill: 1, x: 0 };
const dim = { fill: 0, x: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'floor-picker',
  title: 'Floor Picker',
  category: 'maps',
  tier: 'paid',
  tags: ['floor', 'level', 'indoor', 'map', 'building', 'storey'],
  states: ['ground', 'first', 'second'],
  duration: 480,
  parts: {
    top: { d: plate(5.8), origin: [12, 5.8], ...dim, second: lit },
    mid: { d: plate(12), origin: [12, 12], ...dim, first: lit, second: dim },
    low: { d: plate(18.2), origin: [12, 18.2], ...lit, first: dim },
  },
  transitions: {
    'ground>first': { low: { span: 0.5 }, mid: { delay: 0.3, span: 0.7, pop: 0.12, ease: 'out' } },
    'first>second': { mid: { span: 0.5 }, top: { delay: 0.3, span: 0.7, pop: 0.12, ease: 'out' } },
    'second>ground': { top: { span: 0.4 }, mid: { delay: 0.15, span: 0.4, flash: 0.0 }, low: { delay: 0.4, span: 0.6, pop: 0.12, ease: 'out' } },
  },
}));

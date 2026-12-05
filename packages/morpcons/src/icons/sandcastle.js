/** @mc-source  Sandcastle: building ↔ built — three towers rise out of the sand mound, a door opens at the base and a flag pops up on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const castle = [
  [3, 21], [3, 11.5], [8, 11.5], [8, 7.5], [10.5, 7.5], [10.5, 9], [13.5, 9], [13.5, 7.5], [16, 7.5], [16, 11.5], [21, 11.5], [21, 21],
];
// Same points pressed down into a low mound.
const mound = castle.map(([x, y]) => [x, y === 21 ? 21 : 21 - 6 * (1 - ((x - 12) / 9.5) ** 2) - (x > 3 && x < 21 ? 0 : 0)]);

export default registerMorpCon(defineMorpCon({
  name: 'sandcastle',
  title: 'Sandcastle',
  category: 'trips',
  tier: 'paid',
  tags: ['sandcastle', 'beach', 'kids', 'sand'],
  states: ['building', 'built'],
  duration: 650,
  parts: {
    body: { d: polygon(...mound), built: { d: polygon(...castle) } },
    door: { d: 'M 10.5 21 L 10.5 18.5 A 1.5 1.5 0 0 1 13.5 18.5 L 13.5 21', draw: 0, built: { draw: 1 } },
    pole: { d: line(12, 9, 12, 3), draw: 0, built: { draw: 1 } },
    flag: { d: polygon([12, 3], [15.5, 4.25], [12, 5.5]), origin: [12, 4.25], opacity: 0, scale: 0, fill: 1, built: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'building>built': {
      body: { span: 0.7, ease: 'outBack' },
      door: { delay: 0.5, span: 0.4 },
      pole: { delay: 0.55, span: 0.25 },
      flag: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
    'built>building': { flag: { span: 0.25 }, pole: { delay: 0.1, span: 0.25 }, door: { span: 0.3 }, body: { delay: 0.25, span: 0.75 } },
  },
}));

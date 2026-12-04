/** @mc-source  Silo: empty ↔ full — grain fills the tall domed cylinder beside the barn, right up to the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Grain inside the cylinder (inner edge 11..18), rising from the floor.
const grain = (top) => rect(12.5, top, 4, 19.5 - top, 0.5);

export default registerMorpCon(defineMorpCon({
  name: 'silo',
  title: 'Silo',
  category: 'architecture',
  tier: 'paid',
  tags: ['silo', 'grain', 'farm', 'storage', 'agriculture'],
  states: ['empty', 'full'],
  duration: 650,
  parts: {
    silo: { d: 'M 10 21 L 10 7 A 4.5 4 0 0 1 19 7 L 19 21' },
    barn: { d: 'M 10 12.5 L 6.5 10 L 3 12.5 L 3 21' },
    ground: { d: line(2.5, 21, 21.5, 21) },
    grain: { d: grain(19.5), fill: 1, opacity: 0, full: { d: grain(8.5), opacity: 1 } },
  },
  transitions: {
    'empty>full': { grain: { ease: 'out' } },
    'full>empty': { grain: { ease: 'in' } },
  },
}));

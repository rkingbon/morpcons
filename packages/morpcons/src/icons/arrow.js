/** @mc-source  Arrow left → up → right → down — one arrow turns a quarter at a time, always the short way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const dirs = { up: 90, right: 180, down: 270 };
const turn = Object.fromEntries(Object.entries(dirs).map(([s, deg]) => [s, { rotate: deg }]));

export default registerMorpCon(defineMorpCon({
  name: 'arrow',
  title: 'Arrow',
  category: 'navigation',
  tier: 'paid',
  tags: ['arrow', 'direction', 'left', 'up', 'right', 'down', 'rotate', 'pointer'],
  states: ['left', 'up', 'right', 'down'],
  duration: 420,
  parts: {
    head: { d: poly([12, 19], [5, 12], [12, 5]), ...turn },
    shaft: { d: line(19, 12, 5, 12), ...turn },
  },
  timing: { head: { ease: 'outBack' }, shaft: { ease: 'outBack' } },
}));

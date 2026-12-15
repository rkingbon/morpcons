/** @mc-source  Arrow to Bar: left → up → right → down — the arrow and its end bar turn together a quarter at a time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const turn = { up: { rotate: 90 }, right: { rotate: 180 }, down: { rotate: 270 } };

export default registerMorpCon(defineMorpCon({
  name: 'arrow-bar',
  title: 'Arrow to Bar',
  category: 'pointers',
  tier: 'free',
  tags: ['arrow to line', 'first', 'last', 'skip', 'end', 'top'],
  states: ['left', 'up', 'right', 'down'],
  duration: 440,
  parts: {
    bar: { d: line(3.5, 5, 3.5, 19), ...turn },
    head: { d: poly([14, 5], [7, 12], [14, 19]), ...turn },
    shaft: { d: line(7, 12, 20.5, 12), ...turn },
  },
  timing: {
    head: { ease: 'outBack' },
    shaft: { ease: 'outBack' },
    bar: { ease: 'outBack' },
  },
}));

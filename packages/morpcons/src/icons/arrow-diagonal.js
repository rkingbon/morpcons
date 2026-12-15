/** @mc-source  Diagonal Arrow: up-right → down-right → down-left → up-left — the arrow turns a quarter at a time, swinging round its centre with a slight overshoot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const turn = { 'down-right': { rotate: 90 }, 'down-left': { rotate: 180 }, 'up-left': { rotate: 270 } };

export default registerMorpCon(defineMorpCon({
  name: 'arrow-diagonal',
  title: 'Diagonal Arrow',
  category: 'pointers',
  tier: 'free',
  tags: ['arrow', 'diagonal', 'northeast', 'direction', 'corner', 'trend'],
  states: ['up-right', 'down-right', 'down-left', 'up-left'],
  duration: 440,
  parts: {
    shaft: { d: line(7, 17, 17, 7), ...turn },
    head: { d: poly([7.5, 7], [17, 7], [17, 16.5]), ...turn },
  },
  timing: {
    head: { ease: 'outBack' },
    shaft: { ease: 'outBack' },
  },
}));

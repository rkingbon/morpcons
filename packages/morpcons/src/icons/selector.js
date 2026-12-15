/** @mc-source  Selector: idle ↔ open — the stacked up and down chevrons part and slide away from each other. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'selector',
  title: 'Selector',
  category: 'pointers',
  tier: 'free',
  tags: ['selector', 'select', 'up down', 'combobox', 'picker', 'chevrons'],
  states: ['idle', 'open'],
  duration: 400,
  parts: {
    up: { d: poly([7, 9.5], [12, 4.5], [17, 9.5]), open: { y: -2 } },
    down: { d: poly([7, 14.5], [12, 19.5], [17, 14.5]), open: { y: 2 } },
  },
  timing: { up: { ease: 'outBack' }, down: { ease: 'outBack' } },
}));

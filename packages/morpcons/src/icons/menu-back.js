/** @mc-source  Menu ↔ Back — the icon spins half a turn while the outer bars fold into an arrowhead. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// The arrow is drawn pointing right and the whole icon turns 180°, so it ends up pointing left.
export default registerMorpCon(defineMorpCon({
  name: 'menu-back',
  title: 'Menu / Back',
  category: 'navigation',
  tier: 'paid',
  tags: ['hamburger', 'menu', 'back', 'arrow', 'return', 'previous', 'navigation', 'drawer'],
  states: ['menu', 'back'],
  duration: 520,
  parts: {
    top: { d: line(4, 6, 20, 6), back: { d: line(12, 5, 19, 12), rotate: 180 } },
    mid: { d: line(4, 12, 20, 12), back: { d: line(5, 12, 19, 12), rotate: 180 } },
    bottom: { d: line(4, 18, 20, 18), back: { d: line(12, 19, 19, 12), rotate: 180 } },
  },
  timing: {
    top: { ease: 'inOut' },
    mid: { ease: 'inOut' },
    bottom: { ease: 'inOut' },
  },
}));

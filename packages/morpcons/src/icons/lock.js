/** @mc-source  Locked ↔ Unlocked — the shackle lifts free. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'lock',
  title: 'Lock',
  category: 'toggles',
  tier: 'paid',
  tags: ['lock', 'unlock', 'security', 'private', 'password', 'padlock'],
  states: ['locked', 'unlocked'],
  duration: 460,
  parts: {
    shackle: {
      d: 'M 8 11 L 8 7.5 A 4 4 0 0 1 16 7.5 L 16 11',
      unlocked: { d: 'M 8 11 L 8 5.5 A 4 4 0 0 1 16 5.5 L 16 6.5' },
    },
    body: { d: rect(5, 11, 14, 10, 2) },
    hole: { d: line(12, 15, 12, 17) },
  },
  timing: { shackle: { ease: 'outBack' } },
  transitions: {
    'unlocked>locked': { body: { pop: 0.06 }, hole: { pop: 0.3 } },
  },
}));

/** @mc-source  Backpack: closed ↔ open — the front flap lifts up into the opening and the carry strap swings. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'backpack',
  title: 'Backpack',
  category: 'learning',
  tier: 'free',
  tags: ['backpack', 'school bag', 'rucksack', 'student', 'bag'],
  states: ['closed', 'open'],
  duration: 540,
  parts: {
    body: { d: 'M 4.5 10 L 4.5 19.5 A 2.5 2.5 0 0 0 7 22 L 17 22 A 2.5 2.5 0 0 0 19.5 19.5 L 19.5 10 A 5 5 0 0 0 14.5 5 L 9.5 5 A 5 5 0 0 0 4.5 10' },
    strap: { d: 'M 9.5 5 L 9.5 4 A 2 2 0 0 1 11.5 2 L 12.5 2 A 2 2 0 0 1 14.5 4 L 14.5 5', origin: [12, 5] },
    flap: {
      d: blob([[4.5, 10, 0], [12, 14], [19.5, 10, 0]], { closed: false }),
      open: { d: blob([[4.5, 10, 0], [12, 7.2], [19.5, 10, 0]], { closed: false }) },
    },
    buckle: { d: line(12, 14, 12, 16.5), origin: [12, 14], open: { d: line(12, 7.2, 12, 7.2), opacity: 0 } },
    pocket: { d: line(8, 19, 16, 19) },
  },
  transitions: {
    'closed>open': {
      buckle: { span: 0.45 },
      flap: { delay: 0.05, span: 0.95, ease: 'outBack' },
      strap: { delay: 0.25, span: 0.75, wiggle: 14 },
    },
    'open>closed': {
      flap: { span: 0.8, ease: 'outBack' },
      buckle: { delay: 0.5, span: 0.5, ease: 'out' },
      strap: { delay: 0.3, span: 0.7, wiggle: 10 },
    },
  },
}));

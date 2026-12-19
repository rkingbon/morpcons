/** @mc-source  Refill Bottle: empty ↔ refilled — the bottle tilts under the tap and water fills it to the neck. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const BODY = 'M 10 8.5 L 10 10 C 8.2 10.8 7.5 11.5 7.5 13 L 7.5 19.5 A 1.5 1.5 0 0 0 9 21 L 15 21 A 1.5 1.5 0 0 0 16.5 19.5 L 16.5 13 C 16.5 11.5 15.8 10.8 14 10 L 14 8.5';
const O = [12, 21];

export default registerMorpCon(defineMorpCon({
  name: 'bottle-refill',
  title: 'Refill Bottle',
  category: 'ecology',
  tier: 'paid',
  tags: ['bottle', 'refill', 'reusable', 'water', 'station'],
  states: ['empty', 'refilled'],
  duration: 900,
  parts: {
    tap: { d: 'M 3 3 L 10 3 A 2 2 0 0 1 12 5 L 12 6' },
    stream: { d: line(12, 7.5, 12, 17), opacity: 0, draw: 0, refilled: { draw: 1 } },
    water: { d: rect(9, 19, 6, 0.5, 0.25), opacity: 0, origin: O, refilled: { d: rect(9, 12.5, 6, 7, 1.2), opacity: 1, fill: 0.3 } },
    body: { d: BODY, origin: O },
  },
  transitions: {
    'empty>refilled': {
      body: { span: 1, wiggle: -5 },
      stream: { span: 0.8, flash: 1, ease: 'out' },
      water: { delay: 0.2, span: 0.8, ease: 'out', wiggle: -5 },
    },
    'refilled>empty': { water: { span: 0.6, ease: 'in' }, stream: { span: 0.3 } },
  },
}));

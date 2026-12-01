/** @mc-source  Hint: hidden ↔ revealed — the folded-over card corner peels back and a small bulb lights up underneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

// Corner fold of size s at the card's bottom-right (21, 21): the mask cuts the card
// along x + y = 42 - s and the flap is the folded-over triangle.
const cutAt = (s) => polygon([19 - s, 23.5], [23.5, 23.5], [23.5, 19 - s]);
const flapAt = (s) => polygon([21 - s, 21], [21 - s, 21 - s], [21, 21 - s]);

export default registerMorpCon(defineMorpCon({
  name: 'hint',
  title: 'Hint',
  category: 'learning',
  tier: 'paid',
  tags: ['hint', 'tip', 'clue', 'help', 'reveal'],
  states: ['hidden', 'revealed'],
  duration: 600,
  parts: {
    cut: { role: 'mask', d: cutAt(9.5), fill: 1, revealed: { d: cutAt(-1.5) } },
    card: { d: rect(3, 3, 18, 18, 3), mask: 'cut' },
    flap: { d: flapAt(9.5), revealed: { d: flapAt(0), opacity: 0 } },
    bulb: {
      d: 'M 10 15 L 10 13.6 A 4 4 0 1 1 14 13.6 L 14 15',
      origin: [12, 11],
      scale: 0.6,
      opacity: 0,
      revealed: { scale: 1, opacity: 1 },
    },
    base: { d: line(10.5, 17.5, 13.5, 17.5), draw: 0, revealed: { draw: 1 } },
  },
  transitions: {
    'hidden>revealed': {
      cut: { span: 0.6, ease: 'inOut' },
      flap: { span: 0.6, ease: 'inOut' },
      bulb: { delay: 0.4, span: 0.6, ease: 'outBack' },
      base: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'revealed>hidden': {
      base: { span: 0.3 },
      bulb: { span: 0.4, ease: 'in' },
      cut: { delay: 0.3, span: 0.7, ease: 'outBack' },
      flap: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));

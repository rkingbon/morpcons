/** @mc-source  Diary: locked ↔ unlocked — the strap across the cover swings off the edge and hangs down, the clasp rides along and the cover lifts. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const strapOn = rect(11, 10, 10, 4.5, 1.5);
const strapOff = rect(18, 12, 4, 9, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'diary',
  title: 'Diary',
  category: 'learning',
  tier: 'paid',
  tags: ['diary', 'journal', 'private', 'personal', 'log'],
  states: ['locked', 'unlocked'],
  duration: 560,
  parts: {
    band: { role: 'mask', d: strapOn, fill: 1, unlocked: { d: strapOff } },
    cover: { d: rect(3, 2, 13, 20, 2), mask: 'band', origin: [3, 22] },
    spine: { d: line(6.5, 2, 6.5, 22), origin: [3, 22] },
    strap: { d: strapOn, unlocked: { d: strapOff } },
    clasp: { d: circle(14, 12.25, 0.9), fill: 1, unlocked: { d: circle(20, 18, 0.9) } },
  },
  transitions: {
    'locked>unlocked': {
      strap: { ease: 'outBack' },
      band: { ease: 'outBack' },
      clasp: { ease: 'outBack' },
      cover: { delay: 0.45, span: 0.55, hop: 1 },
      spine: { delay: 0.45, span: 0.55, hop: 1 },
    },
    'unlocked>locked': {
      strap: { ease: 'inOut' },
      band: { ease: 'inOut' },
      clasp: { ease: 'inOut', pop: 0.3 },
    },
  },
}));

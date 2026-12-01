/** @mc-source  Lesson: locked → unlocked → complete — the lock on the lesson card pops open, then its shackle folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const shackle = (x0, y0, x1, y1, x2, y2, x3, y3, r) =>
  `M ${x0} ${y0} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${x3} ${y3}`;

export default registerMorpCon(defineMorpCon({
  name: 'lesson',
  title: 'Lesson',
  category: 'learning',
  tier: 'paid',
  tags: ['lesson', 'module', 'unit', 'course step', 'chapter'],
  states: ['locked', 'unlocked', 'complete'],
  duration: 520,
  parts: {
    card: { d: rect(3, 3, 18, 18, 3) },
    shackle: {
      d: shackle(9.75, 11.5, 9.75, 9.5, 14.25, 9.5, 14.25, 11.5, 2.25),
      unlocked: { d: shackle(9.75, 11.5, 9.75, 7.8, 14.25, 7.8, 14.25, 8.8, 2.25) },
      complete: { d: shackle(7.8, 12.3, 10.8, 15.3, 10.8, 15.3, 16.2, 9.4, 0.01) },
    },
    body: {
      d: rect(8, 11.5, 8, 6, 1.5),
      origin: [12, 14.5],
      unlocked: { draw: 1 },
      complete: { d: rect(11, 14, 2, 1, 0.5), draw: 0, opacity: 0 },
    },
  },
  transitions: {
    'locked>unlocked': { shackle: { ease: 'outBack' }, body: { delay: 0.2, span: 0.6, pop: 0.08 } },
    'unlocked>complete': {
      body: { span: 0.5, ease: 'in' },
      shackle: { delay: 0.1, span: 0.9, ease: 'out' },
      card: { delay: 0.45, span: 0.55, hop: 1.2 },
    },
    'complete>locked': {
      shackle: { span: 0.8, ease: 'inOut' },
      body: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'unlocked>locked': { shackle: { span: 0.6, ease: 'in' }, body: { delay: 0.5, span: 0.5, pop: 0.06 } },
  },
}));

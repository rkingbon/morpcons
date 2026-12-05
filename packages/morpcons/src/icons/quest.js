/** @mc-source  Quest: open ↔ complete — the written lines are struck away and a check stamps onto the scroll. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'quest',
  title: 'Quest',
  category: 'games',
  tier: 'paid',
  tags: ['quest', 'mission', 'task', 'scroll', 'objective'],
  states: ['open', 'complete'],
  duration: 560,
  parts: {
    sheet: { d: 'M 19 16.5 L 19 5 A 2 2 0 0 0 17 3 L 4.5 3' },
    roll: { d: 'M 8.5 21 L 19.5 21 A 2 2 0 0 0 21.5 19 L 21.5 18 A 1 1 0 0 0 20.5 17 L 11 17 A 1 1 0 0 0 10 18 L 10 19 A 2 2 0 1 1 6 19 L 6 5 A 2 2 0 1 0 2 5 L 2 7 A 1 1 0 0 0 3 8 L 6 8' },
    lineA: { d: line(10, 8, 15, 8), complete: { draw: 0 } },
    lineB: { d: line(10, 12, 15, 12), complete: { draw: 0 } },
    check: { d: poly([9.5, 10.2], [11.6, 12.4], [15.6, 7.8]), origin: [12.5, 10], draw: 0, complete: { draw: 1 } },
  },
  transitions: {
    'open>complete': {
      lineA: { span: 0.35 }, lineB: { delay: 0.1, span: 0.35 },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.2 },
    },
    'complete>open': { check: { span: 0.4 }, lineA: { delay: 0.35, span: 0.5 }, lineB: { delay: 0.45, span: 0.55 } },
  },
}));

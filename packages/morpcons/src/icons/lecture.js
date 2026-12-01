/** @mc-source  Lecture: idle ↔ presenting — the figure beside the board raises the pointer and a line writes across the board. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const HAND = [8.5, 15];

export default registerMorpCon(defineMorpCon({
  name: 'lecture',
  title: 'Lecture',
  category: 'learning',
  tier: 'paid',
  tags: ['lecture', 'teacher', 'instructor', 'class', 'presentation'],
  states: ['idle', 'presenting'],
  duration: 600,
  parts: {
    board: { d: rect(10.5, 3, 11, 10, 1.5) },
    l1: { d: line(13.5, 6.5, 18.5, 6.5) },
    l2: { d: line(15.5, 9.5, 18.5, 9.5), draw: 0, presenting: { draw: 1 } },
    head: { d: circle(5.5, 7.5, 2.3), origin: [5.5, 7.5] },
    body: { d: 'M 2 21 L 2 15.5 A 3.5 3.5 0 0 1 9 15.5 L 9 21' },
    stick: { d: line(HAND[0], HAND[1], 16, 17.5), origin: HAND, presenting: { d: line(HAND[0], HAND[1], 13.5, 10) } },
  },
  transitions: {
    'idle>presenting': {
      stick: { span: 0.55, ease: 'outBack' },
      head: { span: 0.5, hop: 0.6 },
      l2: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'presenting>idle': { l2: { span: 0.4 }, stick: { delay: 0.25, span: 0.75, ease: 'inOut' } },
  },
}));

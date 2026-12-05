/** @mc-source  Departure Board: on-time ↔ delayed — the flap rows flip to new values in turn and the second row's status turns into a warning sign. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'departure-board',
  title: 'Departure Board',
  category: 'trips',
  tier: 'free',
  tags: ['departures', 'board', 'flights', 'schedule', 'delay'],
  states: ['on-time', 'delayed'],
  duration: 620,
  parts: {
    board: { d: rect(2.5, 3, 19, 14, 2), origin: [12, 10] },
    post: { d: line(12, 17, 12, 21) },
    // Each flap line springs to a new length, like a split-flap value changing.
    row1: { d: line(5.5, 7.5, 12.5, 7.5), delayed: { d: line(5.5, 7.5, 11, 7.5) } },
    row2: { d: line(5.5, 12.5, 11, 12.5), delayed: { d: line(5.5, 12.5, 12.5, 12.5) } },
    ok1: { d: line(15.5, 7.5, 18.5, 7.5) },
    ok2: { d: line(15.5, 12.5, 18.5, 12.5), delayed: { d: line(17, 12.5, 17, 12.5), opacity: 0 } },
    warn: { d: polygon([17, 10.5], [18.9, 13.9], [15.1, 13.9]), origin: [17, 12.5], opacity: 0, scale: 0.4, delayed: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'on-time>delayed': {
      row1: { span: 0.45, ease: 'spring' },
      row2: { delay: 0.15, span: 0.45, ease: 'spring' },
      ok2: { delay: 0.3, span: 0.25 },
      warn: { delay: 0.5, span: 0.5, ease: 'outBack' },
      board: { delay: 0.55, span: 0.45, shake: 0.6 },
    },
    'delayed>on-time': { warn: { span: 0.35 }, ok2: { delay: 0.3, span: 0.35 }, row1: { delay: 0.2, span: 0.45, ease: 'spring' }, row2: { delay: 0.35, span: 0.45, ease: 'spring' } },
  },
}));

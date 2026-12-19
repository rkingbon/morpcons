/** @mc-source  Rubber Stamp: idle ↔ stamped — the stamp presses down onto the paper, lifts off and leaves a solid rectangle imprint. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const lift = (d) => ({ d, origin: [12, 16], stamped: { y: -1.5 } });

export default registerMorpCon(defineMorpCon({
  name: 'rubber-stamp',
  title: 'Rubber Stamp',
  category: 'documents',
  tier: 'paid',
  tags: ['stamp', 'approve', 'notary', 'official', 'seal'],
  states: ['idle', 'stamped'],
  duration: 680,
  parts: {
    handle: lift('M 14 13 L 14 10.5 C 14 9 15 9 15 7 A 3 3 0 0 0 9 7 C 9 9 10 9 10 10.5 L 10 13'),
    base: lift(rect(4, 13, 16, 4.5, 1.5)),
    paper: { d: line(3, 21, 21, 21), stamped: { opacity: 0 } },
    mark: { d: rect(5.5, 19.5, 13, 2, 1), fill: 1, opacity: 0, origin: [12, 20.5], scale: 0.6, stamped: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>stamped': {
      handle: { span: 0.9, hop: -2.5, ease: 'out' },
      base: { span: 0.9, hop: -2.5, ease: 'out', pop: 0.05 },
      paper: { delay: 0.35, span: 0.2 },
      mark: { delay: 0.4, span: 0.45, ease: 'outBack' },
    },
    'stamped>idle': { mark: { span: 0.4 }, paper: { delay: 0.3, span: 0.5 } },
  },
}));

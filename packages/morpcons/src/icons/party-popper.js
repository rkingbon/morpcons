/** @mc-source  Party Popper: idle ↔ popped — the cone kicks back and confetti and a streamer burst out of its mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const A = [3, 21]; // cone tip
const M = [10.5, 13.5]; // cone mouth
const burst = { origin: M, opacity: 0, scale: 0.2, popped: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'party-popper',
  title: 'Party Popper',
  category: 'community',
  tier: 'paid',
  tags: ['party', 'celebrate', 'confetti', 'congrats', 'tada', 'launch'],
  states: ['idle', 'popped'],
  duration: 760,
  parts: {
    cone: { d: polygon(A, [7, 10], [14, 17]), origin: A, popped: { rotate: 6 } },
    band: { d: line(5.3, 14.7, 9.3, 18.7), origin: A, popped: { rotate: 6 } },
    streamer: { d: 'M 11.5 12.5 C 12 9 15.5 10 15 6.5 C 14.7 4.5 16.5 3.5 18 4', draw: 0.25, popped: { draw: 1 } },
    a: { d: line(8.5, 6.5, 9.5, 3.5), ...burst },
    b: { d: line(18, 12.5, 21, 11.5), ...burst },
    c: { d: circle(20, 7.5, 0.3), ...burst },
    e: { d: circle(18.5, 17, 0.3), ...burst },
  },
  timing: {
    cone: { span: 0.5, ease: 'outBack' }, band: { span: 0.5, ease: 'outBack' },
    streamer: { delay: 0.1, span: 0.7, ease: 'out' },
    a: { delay: 0.1, span: 0.6, ease: 'outBack' }, b: { delay: 0.15, span: 0.6, ease: 'outBack' },
    c: { delay: 0.2, span: 0.6, ease: 'outBack' }, e: { delay: 0.25, span: 0.6, ease: 'outBack' },
  },
}));

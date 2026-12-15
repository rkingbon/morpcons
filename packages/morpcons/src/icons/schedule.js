/** @mc-source  Schedule: now ↔ later — a clock badge slides onto the send arrow and its hand jumps forward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const B = [17.5, 17.5];
const badge = { origin: B, opacity: 0, x: 5, scale: 0.6, later: { opacity: 1, x: 0, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'schedule',
  title: 'Schedule',
  category: 'time',
  tier: 'free',
  tags: ['schedule', 'send later', 'plan', 'queue', 'post later'],
  states: ['now', 'later'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: circle(17.5, 17.5, 4.6), fill: 1, maskWidth: 2.4, ...badge },
    plane: { d: polygon([21, 3], [14.5, 21], [11, 13], [3, 9.5]), mask: 'm' },
    fold: { d: line(21, 3, 11, 13), mask: 'm' },
    face: { d: circle(17.5, 17.5, 4.6), ...badge },
    hand: { d: line(17.5, 17.5, 17.5, 15), ...badge, rotate: -100, later: { ...badge.later, rotate: 0 } },
    hand2: { d: line(17.5, 17.5, 19, 18.5), ...badge },
  },
  timing: {
    m: { span: 0.55, ease: 'out' },
    face: { span: 0.55, ease: 'out' },
    hand2: { span: 0.55, ease: 'out' },
    hand: { span: 0.55, ease: 'out' },
  },
  transitions: {
    'now>later': { hand: { delay: 0.3, span: 0.7, ease: 'spring' } },
    'later>now': { hand: { delay: 0, span: 0.4, ease: 'in' } },
  },
}));

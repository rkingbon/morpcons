/** @mc-source  Lunch Break: working ↔ break — the clock shrinks aside with its hands jumping to lunchtime as a fork and knife slide in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const FORK = 'M 12.5 3 V 7.5 C 12.5 9 13.5 10 14.5 10 C 15.5 10 16.5 9 16.5 7.5 V 3 M 14.5 3 V 21';
const KNIFE = 'M 21 14 V 3 C 19.2 3.4 18.5 5.5 18.5 8 V 12.5 C 18.5 13.3 19.2 14 20 14 H 21 V 21';
const enter = { x: 5, opacity: 0, rotate: 15, origin: [17, 12], break: { x: 0, opacity: 1, rotate: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'lunch-break',
  title: 'Lunch Break',
  category: 'time',
  tier: 'paid',
  tags: ['lunch', 'break', 'pause', 'away', 'meal', 'schedule'],
  states: ['working', 'break'],
  duration: 680,
  parts: {
    face: { d: circle(12, 12, 9), break: { d: circle(6.5, 12, 4.5) } },
    minute: { d: line(12, 12, 12, 6.5), break: { d: line(6.5, 12, 6.5, 9) } },
    hour: { d: line(12, 12, 15.5, 14), break: { d: line(6.5, 12, 8.4, 12) } },
    fork: { d: FORK, ...enter },
    knife: { d: KNIFE, ...enter },
  },
  timing: {
    face: { span: 0.6, ease: 'inOut' },
    minute: { span: 0.6, ease: 'inOut' },
    hour: { span: 0.6, ease: 'inOut' },
    fork: { delay: 0.35, span: 0.65, ease: 'outBack' },
    knife: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'break>working': { fork: { delay: 0, span: 0.4, ease: 'in' }, knife: { delay: 0, span: 0.4, ease: 'in' }, face: { delay: 0.3, span: 0.7 }, minute: { delay: 0.3, span: 0.7 }, hour: { delay: 0.3, span: 0.7 } },
  },
}));

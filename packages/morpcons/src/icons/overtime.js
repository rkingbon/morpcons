/** @mc-source  Overtime: regular ↔ overtime — the minute hand passes twelve, an extra arc sweeps around the clock and a plus badge pops on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [11, 13];
const P = [19, 19];
const pop = { origin: P, scale: 0, opacity: 0, overtime: { scale: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'overtime',
  title: 'Overtime',
  category: 'time',
  tier: 'paid',
  tags: ['overtime', 'extra hours', 'late shift', 'timesheet', 'work hours'],
  states: ['regular', 'overtime'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: circle(19, 19, 2.5), fill: 1, maskWidth: 2.4, origin: P, scale: 0, overtime: { scale: 1 } },
    face: { d: circle(11, 13, 7.5), mask: 'm' },
    minute: { d: line(11, 13, 11, 8.5), origin: C, rotate: -30, overtime: { rotate: 90 } },
    hour: { d: line(11, 13, 9.6, 15.4) },
    extra: { d: arc(11, 13, 10.5, -90, 0), draw: 0, overtime: { draw: 1 } },
    plusH: { d: line(16.5, 19, 21.5, 19), ...pop },
    plusV: { d: line(19, 16.5, 19, 21.5), ...pop },
  },
  timing: {
    minute: { span: 0.6, ease: 'inOut' },
    extra: { delay: 0.15, span: 0.6, ease: 'out' },
    m: { delay: 0.55, span: 0.45, ease: 'outBack' },
    plusH: { delay: 0.55, span: 0.45, ease: 'outBack' },
    plusV: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'overtime>regular': { m: { delay: 0, span: 0.35, ease: 'in' }, plusH: { delay: 0, span: 0.35, ease: 'in' }, plusV: { delay: 0, span: 0.35, ease: 'in' }, extra: { delay: 0.2, span: 0.6, ease: 'inOut' }, minute: { delay: 0.3, span: 0.7 } },
  },
}));

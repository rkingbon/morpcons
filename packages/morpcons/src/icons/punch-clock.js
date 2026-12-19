/** @mc-source  Time Clock: clocked-out ↔ clocked-in — the time card slides up into the slot under the clock face, the machine punches and the minute hand jumps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const C = [12, 9];
const BOX = rect(3, 2, 18, 14, 4);
const card = (y) => rect(12.5, y, 6.5, 9, 1.2);

export default registerMorpCon(defineMorpCon({
  name: 'punch-clock',
  title: 'Time Clock',
  category: 'time',
  tier: 'paid',
  tags: ['clock in', 'clock out', 'timesheet', 'attendance', 'shift'],
  states: ['clocked-out', 'clocked-in'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: BOX, fill: 1, maskWidth: 1.3 },
    card: { d: card(13), mask: 'm', 'clocked-in': { d: card(10.5) } },
    mark: { d: line(14.6, 19.5, 16.9, 19.5), mask: 'm', 'clocked-in': { d: line(14.6, 17, 16.9, 17) } },
    body: { d: BOX, origin: [12, 16] },
    face: { d: circle(12, 9, 4.5), origin: [12, 16] },
    hour: { d: line(12, 9, 10.7, 8), origin: [12, 16] },
    minute: { d: line(12, 9, 12, 6.6), origin: C, rotate: 0, 'clocked-in': { rotate: 90 } },
  },
  timing: {
    card: { span: 0.5, ease: 'in' },
    mark: { span: 0.5, ease: 'in' },
    minute: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'clocked-out>clocked-in': {
      body: { delay: 0.45, span: 0.4, pop: -0.05 }, face: { delay: 0.45, span: 0.4, pop: -0.05 }, hour: { delay: 0.45, span: 0.4, pop: -0.05 },
    },
    'clocked-in>clocked-out': { card: { span: 0.6, ease: 'outBack' }, mark: { span: 0.6, ease: 'outBack' }, minute: { delay: 0.1, span: 0.6 } },
  },
}));

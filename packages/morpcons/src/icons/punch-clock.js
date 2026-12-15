/** @mc-source  Time Clock: clocked-out ↔ clocked-in — the time card drops into the slot, the machine punches and its clock hand jumps. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const C = [12, 15.75];

export default registerMorpCon(defineMorpCon({
  name: 'punch-clock',
  title: 'Time Clock',
  category: 'time',
  tier: 'paid',
  tags: ['clock in', 'clock out', 'timesheet', 'attendance', 'shift'],
  states: ['clocked-out', 'clocked-in'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: rect(5, 10, 14, 11.5, 2.5), fill: 1, maskWidth: 2.4 },
    card: { d: rect(8, 1.5, 8, 11, 1), mask: 'm', 'clocked-in': { d: rect(8, 6.5, 8, 11, 1) } },
    l1: { d: line(10, 4, 14, 4), mask: 'm', 'clocked-in': { d: line(10, 9, 14, 9) } },
    l2: { d: line(10, 6.8, 12.5, 6.8), mask: 'm', 'clocked-in': { d: line(10, 11.8, 12.5, 11.8) } },
    body: { d: rect(5, 10, 14, 11.5, 2.5), origin: [12, 21.5] },
    face: { d: circle(12, 15.75, 3), origin: [12, 21.5] },
    hand: { d: line(12, 15.75, 12, 14), origin: C, rotate: -60, 'clocked-in': { rotate: 60 } },
  },
  timing: {
    card: { span: 0.5, ease: 'in' },
    l1: { span: 0.5, ease: 'in' },
    l2: { span: 0.5, ease: 'in' },
    hand: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'clocked-out>clocked-in': { body: { delay: 0.45, span: 0.4, pop: -0.08 }, face: { delay: 0.45, span: 0.4, pop: -0.08 } },
    'clocked-in>clocked-out': { card: { span: 0.6, ease: 'outBack' }, l1: { span: 0.6, ease: 'outBack' }, l2: { span: 0.6, ease: 'outBack' }, hand: { delay: 0.1, span: 0.6 } },
  },
}));

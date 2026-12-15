/** @mc-source  Overdue: on-time ↔ overdue — the calendar's check gives way to an exclamation mark that shakes on the page. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const C = [12, 15.5];

export default registerMorpCon(defineMorpCon({
  name: 'overdue',
  title: 'Overdue',
  category: 'alerts',
  tier: 'paid',
  tags: ['overdue', 'late', 'past due', 'deadline', 'missed', 'warning'],
  states: ['on-time', 'overdue'],
  duration: 600,
  parts: {
    page: { d: rect(3, 5, 18, 16, 2) },
    top: { d: line(3, 10, 21, 10) },
    ringL: { d: line(8, 3, 8, 7) },
    ringR: { d: line(16, 3, 16, 7) },
    check: { d: poly([9, 15.5], [11, 17.5], [15, 13.5]), origin: C, overdue: { opacity: 0, draw: 0, scale: 0.6 } },
    bar: { d: line(12, 12.8, 12, 15.8), origin: [12, 19], opacity: 0, scale: 0.3, overdue: { opacity: 1, scale: 1 } },
    dot: { d: circle(12, 18.3, 0.2), origin: [12, 19], opacity: 0, scale: 0, overdue: { opacity: 1, scale: 1 } },
  },
  loops: {
    overdue: (t) => {
      const s = Math.sin(t / 45) * Math.max(0, Math.sin(t / 500)) ** 6;
      return { bar: { rotate: s * 12 }, dot: { rotate: s * 12 } };
    },
  },
  timing: {
    check: { span: 0.4, ease: 'in' },
    bar: { delay: 0.35, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'overdue>on-time': { bar: { delay: 0, span: 0.4, ease: 'in' }, dot: { delay: 0, span: 0.4, ease: 'in' }, check: { delay: 0.35, span: 0.6, ease: 'out' } },
  },
}));

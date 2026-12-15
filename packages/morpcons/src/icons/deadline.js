/** @mc-source  Deadline: upcoming ↔ overdue — a flag on the clock's edge waves, then the clock shakes as its hands turn into an exclamation mark. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon } from '../shapes.js';

const C = [10.5, 13.5];
const [px, py] = polar(10.5, 13.5, 7.5, -50);
const FT = [px, 2.5];
const shakeO = (t) => ({ x: Math.sin(t / 40) * 0.9 * Math.max(0, Math.sin(t / 520)) ** 6 });
const gone = { origin: C, overdue: { opacity: 0, scale: 0.3 } };
const bang = { origin: [10.5, 17], opacity: 0, scale: 0.3, overdue: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'deadline',
  title: 'Deadline',
  category: 'time',
  tier: 'paid',
  tags: ['deadline', 'due date', 'overdue', 'late', 'cutoff'],
  states: ['upcoming', 'overdue'],
  duration: 620,
  parts: {
    face: { d: circle(10.5, 13.5, 7.5) },
    pole: { d: line(px, py, px, 2.5) },
    flag: { d: polygon(FT, [px + 6, 4.25], [px, 6]), origin: FT, overdue: { rotate: 25 } },
    minute: { d: line(10.5, 13.5, 10.5, 9), ...gone, rotate: 25, overdue: { ...gone.overdue, rotate: 40 } },
    hour: { d: line(10.5, 13.5, 13, 15), ...gone },
    bar: { d: line(10.5, 9.5, 10.5, 13.8), ...bang },
    dot: { d: circle(10.5, 17, 0.2), ...bang },
  },
  loops: {
    upcoming: (t) => ({ flag: { rotate: Math.sin(t / 260) * 7 } }),
    overdue: (t) => {
      const s = shakeO(t);
      return { face: s, pole: s, flag: s, bar: s, dot: s };
    },
  },
  timing: {
    minute: { span: 0.45, ease: 'in' },
    hour: { span: 0.45, ease: 'in' },
    flag: { span: 0.6, ease: 'outBack' },
    bar: { delay: 0.35, span: 0.6, ease: 'outBack' },
    dot: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'upcoming>overdue': { face: { delay: 0.3, span: 0.7, shake: 1.2 } },
    'overdue>upcoming': { bar: { delay: 0, span: 0.4, ease: 'in' }, dot: { delay: 0, span: 0.4, ease: 'in' }, minute: { delay: 0.35, span: 0.65, ease: 'outBack' }, hour: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

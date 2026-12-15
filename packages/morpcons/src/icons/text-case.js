/** @mc-source  Text Case: lower → upper → title — a lowercase a shrinks away as a capital A rises, then the A steps left and a small a pops in beside it: Aa. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const A_BIG = { legs: poly([5, 20], [12, 4], [19, 20]), bar: line(7.6, 14.5, 16.4, 14.5) };
const A_SMALL = { legs: poly([2, 20], [6.8, 7], [11.6, 20]), bar: line(3.7, 15.5, 9.9, 15.5) };
const a_BIG = { bowl: circle(11, 14, 6), stem: line(17, 7.5, 17, 20) };
const a_SMALL = { bowl: circle(17.6, 16.7, 3.3), stem: line(20.9, 12.8, 20.9, 20) };

const capA = (k) => ({
  d: A_BIG[k], origin: [12, 14], opacity: 0, scale: 0.4,
  upper: { opacity: 1, scale: 1 },
  title: { d: A_SMALL[k], opacity: 1, scale: 1 },
});
const lowA = (k) => ({
  d: a_BIG[k], origin: [17, 16.5],
  upper: { d: a_SMALL[k], opacity: 0, scale: 0.3 },
  title: { d: a_SMALL[k] },
});

export default registerMorpCon(defineMorpCon({
  name: 'text-case',
  title: 'Text Case',
  category: 'text',
  tier: 'paid',
  tags: ['text case', 'uppercase', 'lowercase', 'capitalize', 'title case', 'caps'],
  states: ['lower', 'upper', 'title'],
  duration: 620,
  parts: {
    legs: capA('legs'),
    bar: capA('bar'),
    bowl: lowA('bowl'),
    stem: lowA('stem'),
  },
  transitions: {
    'lower>upper': {
      bowl: { span: 0.45, ease: 'in' }, stem: { span: 0.45, ease: 'in' },
      legs: { delay: 0.3, span: 0.7, ease: 'outBack' }, bar: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'upper>title': {
      legs: { span: 0.6 }, bar: { span: 0.6 },
      bowl: { delay: 0.4, span: 0.6, ease: 'outBack' }, stem: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'title>lower': {
      legs: { span: 0.45, ease: 'in' }, bar: { span: 0.45, ease: 'in' },
      bowl: { delay: 0.25, span: 0.75, ease: 'outBack' }, stem: { delay: 0.25, span: 0.75, ease: 'outBack' },
    },
  },
}));

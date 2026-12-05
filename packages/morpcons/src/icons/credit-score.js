/** @mc-source  Credit Score: low ↔ high — the needle swings across the segmented gauge, lighting the segment it lands on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const C = [12, 16];
const segs = [[184, 232], [246, 294], [308, 356]];
const dim = 0.35;

export default registerMorpCon(defineMorpCon({
  name: 'credit-score',
  title: 'Credit Score',
  category: 'money',
  tier: 'paid',
  tags: ['credit score', 'rating', 'credit', 'report', 'loan'],
  states: ['low', 'high'],
  duration: 650,
  parts: {
    s0: { d: arc(...C, 9, ...segs[0]), high: { opacity: dim } },
    s1: { d: arc(...C, 9, ...segs[1]), opacity: dim, high: { opacity: dim } },
    s2: { d: arc(...C, 9, ...segs[2]), opacity: dim, high: { opacity: 1 } },
    needle: { d: line(12, 16, 12, 10), origin: C, rotate: -62, high: { rotate: 62 } },
    hub: { d: circle(12, 16, 1.6), fill: 1 },
  },
  transitions: {
    'low>high': { needle: { span: 0.85, ease: 'spring' }, s0: { span: 0.4 }, s2: { delay: 0.55, span: 0.45 } },
    'high>low': { needle: { span: 0.85, ease: 'spring' }, s2: { span: 0.4 }, s0: { delay: 0.55, span: 0.45 } },
  },
}));

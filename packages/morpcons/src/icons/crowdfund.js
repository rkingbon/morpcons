/** @mc-source  Crowdfund: funding ↔ funded — the progress bar under three backers fills to the end and a star pops above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect, sparkle } from '../shapes.js';

const person = (x) => `${circle(x, 9.5, 1.8)} M ${x - 2.8} 15 A 2.8 2.8 0 0 1 ${x + 2.8} 15`;

export default registerMorpCon(defineMorpCon({
  name: 'crowdfund',
  title: 'Crowdfund',
  category: 'community',
  tier: 'paid',
  tags: ['crowdfunding', 'kickstarter', 'backers', 'funding goal', 'campaign', 'pledge'],
  states: ['funding', 'funded'],
  duration: 800,
  parts: {
    left: { d: person(5.5) },
    mid: { d: person(12) },
    right: { d: person(18.5) },
    bar: { d: rect(2.5, 17.5, 19, 4, 2) },
    fill: { d: line(4.5, 19.5, 10, 19.5), funded: { d: line(4.5, 19.5, 19.5, 19.5) } },
    star: { d: sparkle(12, 4, 2.6, 0.9), origin: [12, 4], opacity: 0, scale: 0.2, funded: { opacity: 1, scale: 1 } },
  },
  timing: { fill: { span: 0.6, ease: 'inOut' }, star: { delay: 0.55, span: 0.45, ease: 'outBack' } },
  transitions: { 'funded>funding': { star: { delay: 0, span: 0.35, ease: 'in' }, fill: { delay: 0.2, span: 0.6 } } },
}));

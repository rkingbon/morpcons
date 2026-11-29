/** @mc-source  Summarize: full ↔ summary — four lines condense into two short ones and a sparkle pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, sparkle } from '../shapes.js';

const S = [17, 15.5];

export default registerMorpCon(defineMorpCon({
  name: 'summarize',
  title: 'Summarize',
  category: 'ai',
  tier: 'paid',
  tags: ['summarize', 'summary', 'tldr', 'condense', 'ai', 'shorten', 'digest', 'text'],
  states: ['full', 'summary'],
  duration: 560,
  parts: {
    l1: { d: line(3, 5, 21, 5), summary: { d: line(3, 7, 13, 7) } },
    l2: { d: line(3, 10, 21, 10), summary: { d: line(3, 12, 9.5, 12) } },
    l3: { d: line(3, 15, 21, 15), summary: { d: line(3, 12, 9.5, 12), opacity: 0 } },
    l4: { d: line(3, 20, 15, 20), summary: { d: line(3, 12, 9.5, 12), opacity: 0 } },
    spark: { d: sparkle(S[0], S[1], 4.6, 1.3), origin: S, scale: 0, opacity: 0, rotate: -60, summary: { scale: 1, opacity: 1, rotate: 0 } },
  },
  timing: {
    l1: { span: 0.6, ease: 'inOut' },
    l2: { delay: 0.05, span: 0.6, ease: 'inOut' },
    l3: { delay: 0.05, span: 0.55, ease: 'inOut' },
    l4: { span: 0.55, ease: 'inOut' },
    spark: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'summary>full': {
      spark: { span: 0.4, ease: 'in' },
      l1: { delay: 0.25, span: 0.75, ease: 'inOut' },
      l2: { delay: 0.3, span: 0.7, ease: 'inOut' },
      l3: { delay: 0.3, span: 0.7, ease: 'inOut' },
      l4: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
  },
}));

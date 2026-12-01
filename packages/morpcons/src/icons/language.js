/** @mc-source  Language Learning: source ↔ target — the letter A in the bubble unfolds into the character 文: its legs cross, the bar rises and a tick appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const bubble = 'M 6.5 18 L 6.5 21.5 L 10.5 18 L 19 18 A 2 2 0 0 0 21 16 L 21 5 A 2 2 0 0 0 19 3 L 5 3 A 2 2 0 0 0 3 5 L 3 16 A 2 2 0 0 0 5 18 Z';

export default registerMorpCon(defineMorpCon({
  name: 'language',
  title: 'Language Learning',
  category: 'learning',
  tier: 'paid',
  tags: ['language', 'learn language', 'translate', 'vocabulary', 'linguistics'],
  states: ['source', 'target'],
  duration: 560,
  parts: {
    bubble: { d: bubble, origin: [6.5, 21.5] },
    legL: { d: line(8.5, 15, 12, 6.5), target: { d: line(8.5, 15, 15, 9.8) } },
    legR: { d: line(12, 6.5, 15.5, 15), target: { d: line(9, 9.8, 15.5, 15) } },
    bar: { d: line(10, 12, 14, 12), target: { d: line(7.5, 8.5, 16.5, 8.5) } },
    tick: { d: line(12, 6.5, 12, 6.5), opacity: 0, target: { d: line(12, 5.5, 12, 6.2), opacity: 1 } },
  },
  transitions: {
    'source>target': {
      bubble: { span: 0.5, pop: 0.06 },
      legL: { delay: 0.1, span: 0.8, ease: 'outBack' },
      legR: { delay: 0.15, span: 0.8, ease: 'outBack' },
      bar: { delay: 0.2, span: 0.7, ease: 'out' },
      tick: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'target>source': {
      tick: { span: 0.3 },
      bubble: { span: 0.5, pop: 0.06 },
      legL: { delay: 0.1, span: 0.8, ease: 'outBack' },
      legR: { delay: 0.15, span: 0.8, ease: 'outBack' },
      bar: { delay: 0.2, span: 0.7, ease: 'out' },
    },
  },
}));

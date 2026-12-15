/** @mc-source  Rewrite: original ↔ rewritten — ragged lines reflow into even ones while a sparkle sweeps across and lands at the end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, sparkle } from '../shapes.js';

const SP = [18.5, 18];

export default registerMorpCon(defineMorpCon({
  name: 'rewrite',
  title: 'Rewrite',
  category: 'ai',
  tier: 'paid',
  tags: ['rewrite', 'rephrase', 'paraphrase', 'improve', 'edit', 'tone'],
  states: ['original', 'rewritten'],
  duration: 620,
  parts: {
    l1: { d: line(7, 6, 15, 6), rewritten: { d: line(3, 6, 21, 6) } },
    l2: { d: line(3, 12, 19, 12), rewritten: { d: line(3, 12, 21, 12) } },
    l3: { d: line(6, 18, 11, 18), rewritten: { d: line(3, 18, 13.5, 18) } },
    spark: { d: sparkle(SP[0], SP[1], 3, 0.9), origin: SP, x: -13, opacity: 0, scale: 0.4, rotate: -90, rewritten: { x: 0, opacity: 1, scale: 1, rotate: 0 } },
  },
  timing: {
    spark: { span: 0.85, ease: 'inOut' },
    l1: { delay: 0.1, span: 0.6, ease: 'outBack' },
    l2: { delay: 0.25, span: 0.6, ease: 'outBack' },
    l3: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'rewritten>original': {
      spark: { span: 0.4, ease: 'in' },
      l1: { delay: 0.2, span: 0.6 }, l2: { delay: 0.3, span: 0.6 }, l3: { delay: 0.4, span: 0.6 },
    },
  },
}));

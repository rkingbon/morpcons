/** @mc-source  Dataset: empty ↔ loaded — the empty table fills row by row with short cell lines and a sparkle pops at the corner. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect, sparkle } from '../shapes.js';

const S = [20, 4];

export default registerMorpCon(defineMorpCon({
  name: 'dataset',
  title: 'Dataset',
  category: 'ai',
  tier: 'paid',
  tags: ['dataset', 'data', 'training data', 'table', 'rows', 'ai'],
  states: ['empty', 'loaded'],
  duration: 600,
  parts: {
    frame: { d: rect(2.5, 6, 16, 15, 2.5) },
    header: { d: line(2.5, 10.5, 18.5, 10.5) },
    a1: { d: line(6, 14, 7.5, 14), draw: 0, loaded: { draw: 1 } },
    b1: { d: line(11, 14, 15, 14), draw: 0, loaded: { draw: 1 } },
    a2: { d: line(6, 17.5, 7.5, 17.5), draw: 0, loaded: { draw: 1 } },
    b2: { d: line(11, 17.5, 13.5, 17.5), draw: 0, loaded: { draw: 1 } },
    spark: { d: sparkle(S[0], S[1], 2.2, 0.7), origin: S, scale: 0, opacity: 0, rotate: -60, loaded: { scale: 1, opacity: 1, rotate: 0 } },
  },
  transitions: {
    'empty>loaded': {
      a1: { span: 0.2, ease: 'out' },
      b1: { delay: 0.15, span: 0.25, ease: 'out' },
      a2: { delay: 0.35, span: 0.2, ease: 'out' },
      b2: { delay: 0.5, span: 0.2, ease: 'out' },
      spark: { delay: 0.6, span: 0.4, ease: 'outBack' },
    },
    'loaded>empty': {
      spark: { span: 0.35, ease: 'in' },
      b2: { delay: 0.1, span: 0.3 },
      a2: { delay: 0.2, span: 0.3 },
      b1: { delay: 0.3, span: 0.3 },
      a1: { delay: 0.4, span: 0.3 },
    },
  },
}));

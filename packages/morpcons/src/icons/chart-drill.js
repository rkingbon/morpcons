/** @mc-source  Drill Down: overview ↔ detail — one solid bar splits apart and spreads into three smaller sub-bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chart-drill',
  title: 'Drill Down',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['drill down', 'detail', 'breakdown', 'expand', 'explore'],
  states: ['overview', 'detail'],
  duration: 620,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    bar: { d: rect(9, 5, 6, 12, 1.5), fill: 0.2, detail: { d: rect(8, 11, 0, 6, 0), fill: 0 } },
    mid: { d: line(12, 17, 12, 11), opacity: 0, detail: { d: line(13, 17, 13, 8), opacity: 1 } },
    right: { d: line(12, 17, 12, 11), opacity: 0, detail: { d: line(18, 17, 18, 13), opacity: 1 } },
  },
  transitions: {
    'overview>detail': {
      bar: { span: 0.7, ease: 'inOut' },
      mid: { delay: 0.15, span: 0.7, ease: 'outBack' },
      right: { delay: 0.25, span: 0.7, ease: 'outBack' },
    },
    'detail>overview': {
      right: { span: 0.6, ease: 'inOut' },
      mid: { delay: 0.1, span: 0.6, ease: 'inOut' },
      bar: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));

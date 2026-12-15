/** @mc-source  Retrieve: idle → searching → found — the magnifier sweeps across the page, then the lines light back up and a sparkle pops beside the lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect, sparkle } from '../shapes.js';

const L = [15, 15];
const S = [20, 5];

export default registerMorpCon(defineMorpCon({
  name: 'retrieve',
  title: 'Retrieve',
  category: 'ai',
  tier: 'paid',
  tags: ['retrieve', 'search', 'rag', 'find', 'sources', 'lookup'],
  states: ['idle', 'searching', 'found'],
  revert: { found: 1800 },
  duration: 540,
  parts: {
    hole: { role: 'mask', d: circle(L[0], L[1], 5.2), fill: 1 },
    page: { d: rect(3, 2.5, 12.5, 17, 2), mask: 'hole' },
    t1: { d: line(6.5, 7, 12, 7), mask: 'hole', searching: { opacity: 0.35 } },
    t2: { d: line(6.5, 10.5, 12, 10.5), mask: 'hole', searching: { opacity: 0.35 } },
    t3: { d: line(6.5, 14, 9, 14), mask: 'hole', searching: { opacity: 0.35 } },
    lens: { d: circle(L[0], L[1], 3.5), origin: L },
    handle: { d: line(17.6, 17.6, 20.5, 20.5), origin: L },
    spark: { d: sparkle(S[0], S[1], 2.4, 0.75), origin: S, scale: 0, opacity: 0, rotate: -60, found: { scale: 1, opacity: 1, rotate: 0 } },
  },
  loops: {
    searching: (t) => {
      const a = (t / 1600) * Math.PI * 2;
      const x = -4 + 4 * Math.cos(a), y = -3.5 * Math.sin(a) * 0.9 - 2;
      return { lens: { x, y }, handle: { x, y }, hole: { x, y } };
    },
  },
  transitions: {
    'idle>searching': { t1: { span: 0.5 }, t2: { delay: 0.1, span: 0.5 }, t3: { delay: 0.2, span: 0.5 } },
    'searching>found': {
      lens: { span: 0.5 }, handle: { span: 0.5 }, hole: { span: 0.5 },
      t1: { delay: 0.3, span: 0.3, pop: 0.06 }, t2: { delay: 0.4, span: 0.3, pop: 0.06 }, t3: { delay: 0.5, span: 0.3, pop: 0.06 },
      spark: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'found>idle': { spark: { span: 0.4, ease: 'in' } },
  },
}));

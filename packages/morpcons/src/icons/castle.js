/** @mc-source  Castle: closed ↔ open — the portcullis rises into the gate arch and a pennant unfurls and flutters on a tower. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'castle',
  title: 'Castle',
  category: 'architecture',
  tier: 'paid',
  tags: ['castle', 'fortress', 'palace', 'medieval', 'kingdom'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    walls: { d: 'M 3 21 L 3 7 L 8 7 L 8 11 L 10 11 L 10 9 L 14 9 L 14 11 L 16 11 L 16 7 L 21 7 L 21 21 Z' },
    slitL: { d: line(5.5, 10.5, 5.5, 12.5) },
    slitR: { d: line(18.5, 10.5, 18.5, 12.5) },
    gate: { d: 'M 9 21 L 9 17 A 3 3 0 0 1 15 17 L 15 21' },
    barV: { d: line(12, 14, 12, 21), open: { d: line(12, 14, 12, 14.6), opacity: 0 } },
    barH: { d: line(9, 18, 15, 18), open: { d: line(10.5, 15, 13.5, 15), opacity: 0 } },
    pole: { d: line(18.5, 7, 18.5, 2.5) },
    flag: { d: polygon([18.5, 2.5], [19.1, 3.5], [18.5, 4.5]), origin: [18.5, 3.5], open: { d: polygon([18.5, 2.5], [21.5, 3.5], [18.5, 4.5]) } },
  },
  loops: {
    open: (t) => ({ flag: { rotate: 4 * Math.sin(t / 160) } }),
  },
  transitions: {
    'closed>open': {
      barH: { span: 0.6, ease: 'inOut' },
      barV: { span: 0.7, ease: 'inOut' },
      flag: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'open>closed': {
      flag: { span: 0.45 },
      barV: { delay: 0.25, span: 0.6, ease: 'in' },
      barH: { delay: 0.3, span: 0.6, ease: 'in' },
      gate: { delay: 0.88, span: 0.12, shake: 0.6 },
    },
  },
}));

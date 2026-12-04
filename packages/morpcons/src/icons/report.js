/** @mc-source  Report: draft ↔ ready — the mini bar chart on the page grows and the title line folds into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'report',
  title: 'Report',
  category: 'data-visuals',
  tier: 'free',
  tags: ['report', 'summary', 'document', 'chart', 'export'],
  states: ['draft', 'ready'],
  duration: 600,
  parts: {
    page: { d: rect(4.5, 2.5, 15, 19, 2.5) },
    mark: {
      d: poly([8.5, 7.5], [11, 7.5], [15.5, 7.5]),
      ready: { d: poly([8.5, 7], [10.5, 9], [14.5, 5]) },
    },
    bar1: { d: line(9, 18, 9, 16), ready: { d: line(9, 18, 9, 14.5) } },
    bar2: { d: line(12, 18, 12, 15), ready: { d: line(12, 18, 12, 12) } },
    bar3: { d: line(15, 18, 15, 16.5), ready: { d: line(15, 18, 15, 10.5) } },
  },
  transitions: {
    'draft>ready': {
      bar1: { span: 0.55, ease: 'outBack' },
      bar2: { delay: 0.1, span: 0.55, ease: 'outBack' },
      bar3: { delay: 0.2, span: 0.55, ease: 'outBack' },
      mark: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.15 },
    },
    'ready>draft': {
      mark: { span: 0.5 },
      bar3: { delay: 0.2, span: 0.6 }, bar2: { delay: 0.3, span: 0.6 }, bar1: { delay: 0.4, span: 0.6 },
    },
  },
}));

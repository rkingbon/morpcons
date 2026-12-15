/** @mc-source  Fact Check: unchecked → verified | flagged — the badge on the document draws a check, or swaps to an exclamation with a shake. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const C = [16.5, 16.5];

export default registerMorpCon(defineMorpCon({
  name: 'fact-check',
  title: 'Fact Check',
  category: 'ai',
  tier: 'paid',
  tags: ['fact check', 'verify', 'hallucination', 'truth', 'source', 'accuracy'],
  states: ['unchecked', 'verified', 'flagged'],
  duration: 520,
  parts: {
    cut: { role: 'mask', d: circle(C[0], C[1], 7), fill: 1 },
    page: { d: rect(3.5, 2.5, 13, 17.5, 2), mask: 'cut' },
    t1: { d: line(7, 7, 13, 7), mask: 'cut' },
    t2: { d: line(7, 10.5, 10.5, 10.5), mask: 'cut' },
    badge: { d: circle(C[0], C[1], 5), origin: C },
    dash: { d: line(14.5, 16.5, 18.5, 16.5), opacity: 0.45, verified: { draw: 0, opacity: 0 }, flagged: { draw: 0, opacity: 0 } },
    check: { d: poly([14, 16.6], [15.8, 18.4], [19, 15]), draw: 0, verified: { draw: 1 } },
    bang: { d: line(16.5, 13.8, 16.5, 16.6), draw: 0, origin: C, flagged: { draw: 1 } },
    bangDot: { d: circle(16.5, 19.3, 0.3), fill: 1, origin: [16.5, 19.3], scale: 0, opacity: 0, flagged: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'unchecked>verified': { dash: { span: 0.35 }, check: { delay: 0.3, span: 0.7, ease: 'out' }, badge: { delay: 0.3, span: 0.7, pop: 0.12 } },
    'unchecked>flagged': { dash: { span: 0.35 }, bang: { delay: 0.3, span: 0.45, ease: 'out', shake: 1.2 }, bangDot: { delay: 0.55, span: 0.45, ease: 'outBack', shake: 1.2 }, badge: { delay: 0.3, span: 0.7, shake: 1.2 } },
    'verified>flagged': { check: { span: 0.4 }, bang: { delay: 0.35, span: 0.4, ease: 'out', shake: 1.2 }, bangDot: { delay: 0.55, span: 0.45, ease: 'outBack', shake: 1.2 }, badge: { delay: 0.35, span: 0.65, shake: 1.2 } },
    'flagged>unchecked': { bang: { span: 0.4 }, bangDot: { span: 0.4 }, dash: { delay: 0.35, span: 0.65 } },
  },
}));

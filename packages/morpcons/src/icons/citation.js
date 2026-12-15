/** @mc-source  Citation: hidden ↔ shown — the last text line makes room and a solid footnote badge with a 1 pops up at its end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const C = [17.5, 17.5];
const one = poly([16, 16.6], [17.75, 15.4], [17.75, 19.6]);

export default registerMorpCon(defineMorpCon({
  name: 'citation',
  title: 'Citation',
  category: 'ai',
  tier: 'paid',
  tags: ['citation', 'source', 'reference', 'footnote', 'cite', 'ai answer'],
  states: ['hidden', 'shown'],
  duration: 560,
  parts: {
    l1: { d: line(3, 4.5, 21, 4.5) },
    l2: { d: line(3, 10.5, 21, 10.5) },
    l3: { d: line(3, 17.5, 18, 17.5), shown: { d: line(3, 17.5, 10, 17.5) } },
    num: { role: 'mask', d: one, maskWidth: 0.85 },
    badge: { d: rect(14, 14, 7, 7, 2), mask: 'num', fill: 1, origin: C, scale: 0, opacity: 0, y: 2, shown: { scale: 1, opacity: 1, y: 0 } },
  },
  timing: {
    l3: { span: 0.5 },
    badge: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'shown>hidden': { badge: { span: 0.4, ease: 'in' }, l3: { delay: 0.3, span: 0.7 } },
  },
}));

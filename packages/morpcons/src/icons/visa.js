/** @mc-source  Visa: pending ↔ approved — a stamp drops onto the document's corner, biting into the page, and a check draws inside its ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const ring = circle(16, 16, 4.5);

export default registerMorpCon(defineMorpCon({
  name: 'visa',
  title: 'Visa',
  category: 'trips',
  tier: 'free',
  tags: ['visa', 'entry', 'permit', 'travel', 'document', 'approval'],
  states: ['pending', 'approved'],
  duration: 560,
  parts: {
    // The stamp's footprint clears a gap in the page underneath.
    hole: { role: 'mask', d: circle(16, 16, 6.2), fill: 1, origin: [16, 16], scale: 0, approved: { scale: 1 } },
    doc: { d: rect(4, 2.5, 14, 18, 2), mask: 'hole' },
    l1: { d: line(7.5, 7, 14.5, 7), mask: 'hole' },
    l2: { d: line(7.5, 10.5, 14.5, 10.5), mask: 'hole' },
    l3: { d: line(7.5, 14, 11, 14), mask: 'hole', approved: { d: line(7.5, 14, 9.5, 14) } },
    ring: { d: ring, origin: [16, 16], opacity: 0, scale: 1.5, approved: { opacity: 1, scale: 1 } },
    check: { d: poly([14, 16.1], [15.5, 17.6], [18.2, 14.8]), draw: 0, approved: { draw: 1 } },
  },
  transitions: {
    'pending>approved': {
      ring: { span: 0.45, ease: 'in' },
      hole: { delay: 0.35, span: 0.2, ease: 'out' },
      doc: { delay: 0.4, span: 0.35, pop: 0.04 },
      l3: { delay: 0.3, span: 0.3 },
      check: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'approved>pending': {
      check: { span: 0.3 },
      ring: { delay: 0.2, span: 0.5, ease: 'out' },
      hole: { delay: 0.2, span: 0.4 },
      l3: { delay: 0.4, span: 0.4 },
    },
  },
}));

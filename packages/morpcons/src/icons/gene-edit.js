/** @mc-source  Gene Editing: idle ↔ cut — a rung of the helix snaps open and a spark flashes at the cut. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, sparkle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'gene-edit',
  title: 'Gene Editing',
  category: 'lab',
  tier: 'paid',
  tags: ['gene', 'editing', 'crispr', 'dna', 'biotech'],
  states: ['idle', 'cut'],
  duration: 520,
  parts: {
    strandA: { d: 'M 8 3 C 8 8 16 8 16 12 C 16 16 8 16 8 21' },
    strandB: { d: 'M 16 3 C 16 8 8 8 8 12 C 8 16 16 16 16 21' },
    rungL: { d: line(8, 12, 12, 12), cut: { d: line(8, 12, 10, 12), x: -1 } },
    rungR: { d: line(12, 12, 16, 12), cut: { d: line(14, 12, 16, 12), x: 1 } },
    topRung: { d: line(10.6, 5.2, 13.4, 5.2) },
    botRung: { d: line(10.6, 18.8, 13.4, 18.8) },
    spark: { d: sparkle(12, 12, 3, 0.8), origin: [12, 12], opacity: 0, scale: 0.4, fill: 1 },
  },
  transitions: {
    'idle>cut': {
      rungL: { span: 0.5, ease: 'out' },
      rungR: { span: 0.5, ease: 'out' },
      spark: { delay: 0.2, span: 0.8, flash: 1, ease: 'out' },
    },
    'cut>idle': { rungL: { delay: 0.2, span: 0.8, ease: 'outBack' }, rungR: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));

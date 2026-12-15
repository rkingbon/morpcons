/** @mc-source  Wristband: idle ↔ tapped — the band swings against the reader and its light pops from a dot into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line, poly, rect } from '../shapes.js';

// The band as a loop with a tag clasp on top.
const band = `${blob(ellipsePts(8.5, 14, 5, 6, 12))}`;
const swing = { origin: [8.5, 13.5], rotate: -10, x: -0.5, tapped: { rotate: 0, x: 1.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'wristband',
  title: 'Wristband',
  category: 'trips',
  tier: 'paid',
  tags: ['wristband', 'festival', 'resort', 'access', 'pass'],
  states: ['idle', 'tapped'],
  duration: 520,
  parts: {
    reader: { d: rect(16, 4, 5.5, 16, 2) },
    dot: { d: circle(18.75, 8, 1), fill: 1, tapped: { d: circle(18.75, 8, 0.2), opacity: 0 } },
    check: { d: poly([17.4, 8.1], [18.5, 9.2], [20.2, 7.2]), draw: 0, tapped: { draw: 1 } },
    slot: { d: line(17.75, 15.5, 19.75, 15.5) },
    band: { d: band, ...swing },
    chip: { d: rect(6.5, 5.5, 4, 3, 0.8), fill: 1, ...swing },
  },
  transitions: {
    'idle>tapped': {
      band: { span: 0.5, ease: 'outBack' }, chip: { span: 0.5, ease: 'outBack' },
      dot: { delay: 0.45, span: 0.25 },
      check: { delay: 0.55, span: 0.45, ease: 'out', pop: 0.2 },
    },
    'tapped>idle': {
      check: { span: 0.35 },
      dot: { delay: 0.3, span: 0.4, ease: 'outBack' },
      band: { delay: 0.1, span: 0.7 }, chip: { delay: 0.1, span: 0.7 },
    },
  },
}));

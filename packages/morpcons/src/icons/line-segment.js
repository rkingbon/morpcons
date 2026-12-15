/** @mc-source  Line Segment: idle ↔ measured — dots pop onto both ends of the line and a length bracket slides down above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const A = [5, 16];
const B = [19, 16];
const dot = (p) => ({ d: circle(...p, 1.4), fill: 1, origin: p, opacity: 0, scale: 0, measured: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'line-segment',
  title: 'Line Segment',
  category: 'geometry',
  tier: 'paid',
  tags: ['segment', 'line', 'endpoints', 'length', 'measure'],
  states: ['idle', 'measured'],
  duration: 600,
  parts: {
    seg: { d: line(...A, ...B) },
    a: dot(A),
    b: dot(B),
    bracket: { d: poly([5, 11], [5, 8], [19, 8], [19, 11]), opacity: 0, y: -4, measured: { opacity: 1, y: 0 } },
  },
  timing: {
    a: { span: 0.5, ease: 'outBack' },
    b: { delay: 0.12, span: 0.5, ease: 'outBack' },
    bracket: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'measured>idle': { a: { span: 0.4, ease: 'in' }, b: { delay: 0, span: 0.4, ease: 'in' }, bracket: { delay: 0, span: 0.5, ease: 'in' } },
  },
}));

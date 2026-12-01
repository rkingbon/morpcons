/** @mc-source  Avocado: whole ↔ halved — the pear shape splits into two halves that lean apart, and the round pit pops up in the left half. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts, line } from '../shapes.js';

// Pear outline: an ellipse whose top half narrows towards the stem end. 12 points.
const pear = (cx, cy, rx, ry) =>
  blob(ellipsePts(cx, cy, rx, ry, 12).map(([x, y]) => {
    const k = y < cy ? 1 - 0.42 * ((cy - y) / ry) : 1;
    return [cx + (x - cx) * k, y];
  }));

const whole = pear(12, 12.8, 7.2, 8.7);
const L = { origin: [7, 21], halved: { d: pear(7, 13, 3.9, 8), rotate: -5 } };
const R = { origin: [17, 21], halved: { d: pear(17, 13, 3.9, 8), rotate: 5 } };

export default registerMorpCon(defineMorpCon({
  name: 'avocado',
  title: 'Avocado',
  category: 'food',
  tier: 'paid',
  tags: ['avocado', 'fruit', 'healthy', 'guacamole', 'produce'],
  states: ['whole', 'halved'],
  duration: 600,
  parts: {
    stem: { d: line(12, 4.1, 12, 2.6), halved: { draw: 0, opacity: 0 } },
    left: { d: whole, ...L },
    right: { d: whole, ...R },
    pit: { d: circle(6.6, 15.6, 1.9), scale: 0, origin: [6.6, 15.6], halved: { scale: 1 } },
  },
  transitions: {
    'whole>halved': {
      left: { span: 0.75, ease: 'outBack' },
      right: { delay: 0.05, span: 0.75, ease: 'outBack' },
      stem: { span: 0.25 },
      pit: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'halved>whole': {
      pit: { span: 0.3 },
      stem: { delay: 0.75, span: 0.25 },
      left: { delay: 0.15, span: 0.85, ease: 'inOut' },
      right: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));

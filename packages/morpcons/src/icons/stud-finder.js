/** @mc-source  Stud Finder: idle ↔ found — the scanner slides along the wall until it sits over the stud, its dot lights and beep arcs pop above it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

const SLIDE = 4.5;

export default registerMorpCon(defineMorpCon({
  name: 'stud-finder',
  title: 'Stud Finder',
  category: 'workshop',
  tier: 'paid',
  tags: ['stud', 'finder', 'wall', 'detect', 'beam'],
  states: ['idle', 'found'],
  duration: 620,
  parts: {
    studL: { d: line(10, 17.5, 10, 21) },
    studR: { d: line(14, 17.5, 14, 21) },
    device: { d: rect(3, 10, 9, 5.5, 2), found: { x: SLIDE } },
    dot: { d: circle(7.5, 12.75, 0.9), found: { x: SLIDE, fill: 1 } },
    arcA: { d: arc(12, 9, 2, -140, -40), draw: 0, found: { draw: 1 } },
    arcB: { d: arc(12, 9, 4.6, -135, -45), draw: 0, found: { draw: 1 } },
  },
  transitions: {
    'idle>found': {
      device: { span: 0.6, ease: 'outBack' },
      dot: { span: 0.6, ease: 'outBack' },
      arcA: { delay: 0.55, span: 0.3, ease: 'out' },
      arcB: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'found>idle': {
      arcA: { span: 0.3 },
      arcB: { span: 0.3 },
      device: { delay: 0.2, span: 0.8 },
      dot: { delay: 0.2, span: 0.8 },
    },
  },
}));

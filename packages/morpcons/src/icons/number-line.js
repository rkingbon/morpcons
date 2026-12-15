/** @mc-source  Number Line: idle ↔ marked — a dot hops along the ticked line in an arc and lands on a further tick, which stretches to mark it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const tick = (x) => ({ d: line(x, 15, x, 19) });

export default registerMorpCon(defineMorpCon({
  name: 'number-line',
  title: 'Number Line',
  category: 'math',
  tier: 'paid',
  tags: ['number line', 'scale', 'integers', 'position', 'ticks'],
  states: ['idle', 'marked'],
  duration: 720,
  parts: {
    axis: { d: line(2.5, 17, 21.5, 17) },
    t1: tick(4),
    t2: tick(8),
    t3: tick(12),
    t4: { d: line(16, 15, 16, 19), marked: { d: line(16, 14, 16, 20) } },
    t5: tick(20),
    trail: { d: arc(12, 11.5, 4, 180, 360), draw: 0, opacity: 0.6, marked: { draw: 1 } },
    dot: { d: circle(8, 11.5, 1.6), fill: 1, origin: [8, 11.5], marked: { x: 8 } },
  },
  timing: {
    dot: { span: 0.75, ease: 'inOut', hop: 5 },
    trail: { delay: 0.05, span: 0.7, ease: 'inOut' },
    t4: { delay: 0.7, span: 0.3, ease: 'outBack' },
  },
  transitions: {
    'marked>idle': { trail: { delay: 0, span: 0.35, ease: 'in' }, t4: { delay: 0, span: 0.3 }, dot: { delay: 0.15, span: 0.85, ease: 'inOut', hop: 5 } },
  },
}));

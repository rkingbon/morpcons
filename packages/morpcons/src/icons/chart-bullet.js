/** @mc-source  Bullet Chart: below ↔ above — the thick measure bar grows from the left and hops past the vertical target marker. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const target = line(16, 4.5, 16, 13.5);

export default registerMorpCon(defineMorpCon({
  name: 'chart-bullet',
  title: 'Bullet Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['bullet', 'target', 'progress', 'range', 'performance'],
  states: ['below', 'above'],
  duration: 600,
  parts: {
    gap: { role: 'mask', d: target, maskWidth: 4 },
    range: { d: rect(3, 5, 18, 8, 2), fill: 1, opacity: 0.2 },
    measure: { d: rect(3, 7, 9, 4, 1.5), fill: 1, mask: 'gap', above: { d: rect(3, 7, 15.5, 4, 1.5) } },
    target: { d: target },
    axis: { d: line(3, 17, 21, 17) },
    t0: { d: line(6, 17, 6, 15.5) },
    t1: { d: line(12, 17, 12, 15.5) },
    t2: { d: line(18, 17, 18, 15.5) },
  },
  timing: {
    measure: { span: 0.85, ease: 'outBack', hop: 0.12 },
  },
}));

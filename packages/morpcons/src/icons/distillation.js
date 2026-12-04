/** @mc-source  Distillation: idle ↔ distilling — drops fall from the condenser exit into the receiving beaker, which fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const fall = (t, offset) => {
  const p = ((t / 800 + offset) % 1 + 1) % 1;
  return { y: p * p * 4.5, opacity: p < 0.15 ? p / 0.15 : 1 - Math.pow((p - 0.15) / 0.85, 4) };
};
const pool = (y) => polygon([15, y], [21, y], [21, 20.5], [15, 20.5]);

export default registerMorpCon(defineMorpCon({
  name: 'distillation',
  title: 'Distillation',
  category: 'lab',
  tier: 'paid',
  tags: ['distillation', 'condense', 'chemistry', 'vapor', 'purify'],
  states: ['idle', 'distilling'],
  duration: 540,
  parts: {
    flask: { d: 'M 5 5 L 5 12.5 A 4.5 4.5 0 1 0 9 12.5 L 9 5' },
    tube: { d: line(9, 5.5, 17.5, 11.5) },
    cup: { d: 'M 15 15.5 L 15 20.5 L 21 20.5 L 21 15.5' },
    pool: { d: pool(20.5), fill: 0.3, distilling: { d: pool(17.5) } },
    drop: { d: circle(17.8, 14, 0.7), origin: [17.8, 14], fill: 1, opacity: 0, scale: 0, distilling: { opacity: 1, scale: 1 } },
  },
  loops: {
    distilling: (t) => ({ drop: fall(t, 0) }),
  },
  transitions: {
    'idle>distilling': { drop: { delay: 0.2, span: 0.5, ease: 'outBack' }, pool: { delay: 0.4, span: 0.6, ease: 'out' } },
    'distilling>idle': { drop: { span: 0.4 }, pool: { delay: 0.1, span: 0.7 } },
  },
}));

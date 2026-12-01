/** @mc-source  Burette: idle ↔ dripping — the stopcock lever turns and drops fall from the tip into the beaker below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const drop = (y) => ({ d: circle(12, y, 0.6), origin: [12, y], fill: 1, opacity: 0, scale: 0, dripping: { opacity: 1, scale: 1 } });
const fall = (t, offset) => {
  const p = ((t / 800 + offset) % 1 + 1) % 1;
  return { y: p * p * 2.8, opacity: p < 0.15 ? p / 0.15 : 1 - Math.pow((p - 0.15) / 0.85, 3) };
};

export default registerMorpCon(defineMorpCon({
  name: 'burette',
  title: 'Burette',
  category: 'lab',
  tier: 'paid',
  tags: ['burette', 'titration', 'drip', 'chemistry', 'measure'],
  states: ['idle', 'dripping'],
  duration: 500,
  parts: {
    tube: { d: rect(10, 2, 4, 10, 1) },
    tip: { d: line(12, 12, 12, 15.5) },
    lever: { d: line(8.5, 14, 15.5, 14), origin: [12, 14], dripping: { rotate: 45 } },
    beaker: { d: 'M 7 17.5 L 7 20 A 1.5 1.5 0 0 0 8.5 21.5 L 15.5 21.5 A 1.5 1.5 0 0 0 17 20 L 17 17.5' },
    drop: drop(16.8),
  },
  loops: {
    dripping: (t) => ({ drop: fall(t, 0) }),
  },
  transitions: {
    'idle>dripping': { lever: { span: 0.55, ease: 'outBack' }, drop: { delay: 0.45, span: 0.55, ease: 'out' } },
    'dripping>idle': { drop: { span: 0.4 }, lever: { delay: 0.2, span: 0.6, ease: 'outBack' } },
  },
}));

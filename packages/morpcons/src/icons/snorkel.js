/** @mc-source  Snorkel: idle ↔ submerged — the mask dips as the waterline rises over it, leaving the tube poking out and puffing bubbles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const wave = (y, a) => {
  let d = `M 2.5 ${y}`;
  for (let i = 0; i < 4; i++) {
    const x = 2.5 + i * 4.75;
    d += ` C ${x + 1.6} ${y - a} ${x + 3.15} ${y + a} ${x + 4.75} ${y}`;
  }
  return d;
};
const dive = { y: -2.5, submerged: { y: 0 } };
const bubble = (x, y, r) => ({ d: circle(x, y, 0.2), fill: 1, opacity: 0, submerged: { d: circle(x, y - 1.5, r), opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'snorkel',
  title: 'Snorkel',
  category: 'trips',
  tier: 'paid',
  tags: ['snorkel', 'diving', 'mask', 'underwater', 'sea'],
  states: ['idle', 'submerged'],
  duration: 640,
  parts: {
    mask: { d: rect(3, 12, 12.5, 7, 3.5), ...dive },
    nose: { d: line(9.25, 14.5, 9.25, 16.5), ...dive },
    tube: { d: 'M 15.5 16.5 L 17.5 16.5 C 19 16.5 19.5 16 19.5 14.5 L 19.5 5', ...dive },
    water: { d: wave(21, 0.4), submerged: { d: wave(8.5, 0.5) } },
    b1: bubble(17, 5, 0.6),
    b2: bubble(15, 3.5, 0.45),
  },
  loops: {
    submerged: (t) => ({ water: { x: 0.4 * Math.sin(t / 220) }, b1: { y: -0.6 * ((t / 700) % 1) }, b2: { y: -0.6 * ((t / 700 + 0.5) % 1) } }),
  },
  transitions: {
    'idle>submerged': {
      mask: { span: 0.7, ease: 'inOut' }, nose: { span: 0.7, ease: 'inOut' }, tube: { span: 0.7, ease: 'inOut' },
      water: { delay: 0.1, span: 0.8, ease: 'out' },
      b1: { delay: 0.65, span: 0.35, ease: 'out' }, b2: { delay: 0.75, span: 0.25, ease: 'out' },
    },
    'submerged>idle': {
      b1: { span: 0.3 }, b2: { span: 0.3 },
      water: { delay: 0.1, span: 0.75, ease: 'inOut' },
      mask: { delay: 0.2, span: 0.8, ease: 'outBack' }, nose: { delay: 0.2, span: 0.8, ease: 'outBack' }, tube: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));

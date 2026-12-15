/** @mc-source  Attention: idle ↔ pulsing — concentric rings ripple outward from the center dot and fade at the edge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const O = [12, 12];

export default registerMorpCon(defineMorpCon({
  name: 'attention',
  title: 'Attention',
  category: 'alerts',
  tier: 'paid',
  tags: ['attention', 'pulse', 'highlight', 'new', 'beacon', 'hotspot'],
  states: ['idle', 'pulsing'],
  duration: 600,
  parts: {
    dot: { d: circle(12, 12, 2.2), fill: 1, origin: O, pulsing: { scale: 1.15 } },
    inner: { d: circle(12, 12, 5.5), origin: O, opacity: 0.45, pulsing: { opacity: 1 } },
    outer: { d: circle(12, 12, 9.5), origin: O, opacity: 0, scale: 0.6, pulsing: { opacity: 0.6, scale: 1 } },
  },
  loops: {
    pulsing: (t) => {
      const a = ((t / 1400)) % 1;
      const b = ((t / 1400) + 0.5) % 1;
      return {
        inner: { scale: 0.6 + 0.8 * a, opacity: 1 - a * 0.9 },
        outer: { scale: 0.55 + 0.45 * b, opacity: 1.6 - b * 1.6 },
        dot: { scale: 1 + Math.sin(t / 220) * 0.08 },
      };
    },
  },
  timing: {
    dot: { span: 0.5, ease: 'outBack' },
    inner: { span: 0.6, ease: 'out' },
    outer: { delay: 0.2, span: 0.7, ease: 'out' },
  },
}));

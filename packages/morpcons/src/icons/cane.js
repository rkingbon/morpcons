/** @mc-source  White Cane: idle ↔ tapping — the walker steps out and sweeps the long cane forward; its tip taps with a small ripple. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, poly } from '../shapes.js';

const HAND = [11, 11];
const TIP = [19.5, 21];

export default registerMorpCon(defineMorpCon({
  name: 'cane',
  title: 'White Cane',
  category: 'inclusive',
  tier: 'paid',
  tags: ['cane', 'white cane', 'blind', 'low vision', 'mobility', 'walking'],
  states: ['idle', 'tapping'],
  duration: 560,
  parts: {
    head: { d: circle(7, 3.8, 1.8), fill: 1, tapping: { d: circle(7.6, 3.9, 1.8) } },
    body: { d: line(7, 7.5, 7, 14), tapping: { d: line(7.6, 7.5, 7, 14) } },
    arm: { d: poly([7, 8.5], [10, 10.5], [HAND[0], HAND[1]]), tapping: { d: poly([7.5, 8.5], [10.2, 10.2], [HAND[0], HAND[1]]) } },
    legs: { d: poly([5.5, 21], [7, 14], [8.5, 21]), tapping: { d: poly([4, 21], [7, 14], [10, 21]) } },
    cane: { d: line(HAND[0], HAND[1], 16.5, 21), origin: HAND, tapping: { d: line(HAND[0], HAND[1], TIP[0], TIP[1]) } },
    rip1: { d: arc(TIP[0], TIP[1] + 0.5, 1.6, 200, 340), origin: TIP, opacity: 0, draw: 0, tapping: { d: arc(TIP[0], TIP[1] + 0.5, 2.6, 200, 340) } },
  },
  transitions: {
    'idle>tapping': {
      legs: { span: 0.6, ease: 'outBack' },
      head: { span: 0.6 }, body: { span: 0.6 }, arm: { span: 0.6 },
      cane: { delay: 0.1, span: 0.6, ease: 'out' },
      rip1: { delay: 0.6, span: 0.4, flash: 1, ease: 'out' },
    },
    'tapping>idle': { cane: { span: 0.6 }, legs: { delay: 0.2, span: 0.8 }, head: { delay: 0.2, span: 0.8 }, body: { delay: 0.2, span: 0.8 }, arm: { delay: 0.2, span: 0.8 } },
  },
  loops: {
    tapping: (t) => {
      const p = (t % 1100) / 1100;
      const sweep = Math.sin(p * Math.PI * 2);
      const hit = Math.max(0, 1 - Math.abs(p - 0.25) * 8);
      return { cane: { rotate: sweep * 6 }, rip1: { opacity: 0 + hit } };
    },
  },
}));

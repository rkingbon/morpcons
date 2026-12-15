/** @mc-source  Bell Curve: narrow ↔ wide — the tall bell flattens and spreads out while the dashed centre mean line stays fixed. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

const XS = [2.5, 5, 7, 8.5, 10, 11, 12, 13, 14, 15.5, 17, 19, 21.5];
const bell = (h, s) => blob(XS.map((x) => [x, 18.5 - h * Math.exp(-((x - 12) ** 2) / (2 * s * s))]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'bell-curve',
  title: 'Bell Curve',
  category: 'math',
  tier: 'paid',
  tags: ['normal distribution', 'gaussian', 'bell curve', 'standard deviation', 'statistics'],
  states: ['narrow', 'wide'],
  duration: 720,
  parts: {
    base: { d: line(2, 21, 22, 21) },
    mean: { d: 'M 12 21 L 12 19 M 12 16.5 L 12 14.5 M 12 12 L 12 10 M 12 7.5 L 12 5.5' },
    bell: { d: bell(14.5, 2.2), wide: { d: bell(8, 4.3) } },
  },
  timing: {
    bell: { span: 0.9, ease: 'outBack' },
  },
}));

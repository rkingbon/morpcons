/** @mc-source  Scroll Hint: idle → bouncing — the chevron drops twice under the line, then rests before the next nudge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// two quick downward bounces in the first half of each 1.6 s cycle, then a pause
const bounce = (t) => {
  const p = (t % 1600) / 1600;
  if (p >= 0.5) return 0;
  const q = p / 0.5;
  return Math.abs(Math.sin(q * Math.PI * 2)) * (q < 0.5 ? 2.2 : 1.2);
};

export default registerMorpCon(defineMorpCon({
  name: 'scroll-hint',
  title: 'Scroll Hint',
  category: 'pointers',
  tier: 'paid',
  tags: ['scroll down', 'more', 'below', 'hint', 'landing page', 'chevron'],
  states: ['idle', 'bouncing'],
  duration: 420,
  parts: {
    bar: { d: line(12, 3.5, 12, 9), bouncing: { d: line(12, 3.5, 12, 8) } },
    chevron: { d: poly([6, 13], [12, 19], [18, 13]), bouncing: { d: poly([6.5, 13], [12, 18.5], [17.5, 13]) } },
  },
  loops: {
    bouncing: (t) => ({ chevron: { y: bounce(t) }, bar: { y: bounce(t) * 0.35 } }),
  },
  transitions: {
    'idle>bouncing': { chevron: { ease: 'out', hop: -1.5 } },
  },
}));

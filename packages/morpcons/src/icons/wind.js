/** @mc-source  Wind: calm ↔ windy — the gusts stretch out to the left and keep drifting while it's windy. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// gust = straight run ending in a curl (same template in both states, only the start x changes)
const gust = (x0, y, x1, r, ex, ey, sweep) => `M ${x0} ${y} L ${x1} ${y} A ${r} ${r} 0 1 ${sweep} ${ex} ${ey}`;

export default registerMorpCon(defineMorpCon({
  name: 'wind',
  title: 'Wind',
  category: 'weather',
  tier: 'paid',
  tags: ['wind', 'breeze', 'air', 'weather', 'gust', 'fan', 'calm', 'windy'],
  states: ['calm', 'windy'],
  duration: 560,
  parts: {
    top: { d: gust(7, 8, 11, 2, 9.8, 4.4, 0), windy: { d: gust(2, 8, 11, 2, 9.8, 4.4, 0) } },
    mid: { d: gust(9, 12, 19.5, 2.5, 17.5, 8, 0), windy: { d: gust(2, 12, 19.5, 2.5, 17.5, 8, 0) } },
    low: { d: gust(8, 16, 14, 2, 12.8, 19.6, 1), windy: { d: gust(3, 16, 14, 2, 12.8, 19.6, 1) } },
  },
  timing: {
    top: { delay: 0.1, span: 0.8, ease: 'outBack' },
    mid: { span: 0.8, ease: 'outBack' },
    low: { delay: 0.2, span: 0.8, ease: 'outBack' },
  },
  loops: {
    windy: (t) => {
      const s = (ph) => Math.sin((t / 900 + ph) * Math.PI * 2);
      return { top: { x: 0.9 * s(0.3) }, mid: { x: 0.9 * s(0) }, low: { x: 0.9 * s(0.6) } };
    },
  },
}));

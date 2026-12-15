/** @mc-source  Tab Order: idle ↔ stepping — the tab arrow hops down to the next field, then keeps stepping through all three in order. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const ROWS = [4.5, 12, 19.5];
const arrow = (y) => `M 2 ${y} L 6.5 ${y} M 4.5 ${y - 2} L 6.5 ${y} L 4.5 ${y + 2}`;
const field = (y) => rect(10, y - 1.75, 11.5, 3.5, 1.75);

export default registerMorpCon(defineMorpCon({
  name: 'tab-order',
  title: 'Tab Order',
  category: 'inclusive',
  tier: 'paid',
  tags: ['tab order', 'keyboard navigation', 'tab key', 'sequence', 'forms', 'focus'],
  states: ['idle', 'stepping'],
  duration: 520,
  parts: {
    f1: { d: field(ROWS[0]) },
    f2: { d: field(ROWS[1]) },
    f3: { d: field(ROWS[2]) },
    arrow: { d: arrow(ROWS[0]), stepping: { d: arrow(ROWS[1]) } },
  },
  transitions: {
    'idle>stepping': { arrow: { ease: 'outBack' } },
    'stepping>idle': { arrow: { ease: 'inOut' } },
  },
  loops: {
    // Step 2 → 3 → 1 → 2 …, easing between fields.
    stepping: (t) => {
      const T = 800, k = Math.floor(t / T);
      if (k === 0) return {};
      const p = Math.min(1, ((t % T) / T) * 3);
      const e = 1 - Math.pow(1 - p, 3);
      const pos = (n) => [0, 7.5, -7.5][((n % 3) + 3) % 3];
      const y = pos(k - 1) + (pos(k) - pos(k - 1)) * e;
      return { arrow: { y } };
    },
  },
}));

/** @mc-source  Health Status: healthy ↔ degraded ↔ down — the pulse line inside the circle goes from steady beats to a jagged scribble to flat. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const X = [3.5, 7, 8.5, 10, 12, 13.5, 15, 17, 20.5];
const pulse = (ys) => poly(...X.map((x, i) => [x, ys[i]]));

export default registerMorpCon(defineMorpCon({
  name: 'health-status',
  title: 'Health Status',
  category: 'alerts',
  tier: 'paid',
  tags: ['health', 'uptime', 'status', 'monitoring', 'heartbeat', 'service'],
  states: ['healthy', 'degraded', 'down'],
  duration: 600,
  parts: {
    ring: { d: circle(12, 12, 9.5), origin: [12, 12] },
    line: {
      d: pulse([12, 12, 12, 7.5, 16.5, 9.5, 12, 12, 12]),
      degraded: { d: pulse([12, 10.5, 13.5, 9.5, 14.5, 10, 13.5, 10.5, 12]) },
      down: { d: pulse([12, 12, 12, 12, 12, 12, 12, 12, 12]) },
    },
  },
  loops: {
    healthy: (t) => {
      const beat = Math.pow(Math.max(0, Math.sin(t / 260)), 12);
      return { ring: { scale: 1 + 0.04 * beat } };
    },
  },
  timing: { line: { span: 1, ease: 'outBack' } },
  transitions: { 'degraded>down': { line: { ease: 'out' } }, 'healthy>down': { line: { ease: 'out' } } },
}));

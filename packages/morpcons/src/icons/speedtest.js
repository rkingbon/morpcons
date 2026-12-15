/** @mc-source  Speed Test: slow ↔ fast — the needle swings across the gauge with a little overshoot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

const H = [12, 14];

export default registerMorpCon(defineMorpCon({
  name: 'speedtest',
  title: 'Speed Test',
  category: 'networks',
  tier: 'paid',
  tags: ['speed test', 'bandwidth', 'mbps', 'internet speed', 'gauge', 'throughput'],
  states: ['slow', 'fast'],
  duration: 620,
  parts: {
    dial: { d: arc(H[0], H[1], 9, 150, 390), origin: H },
    needle: { d: line(H[0], H[1], H[0], 8.5), origin: H, rotate: -95, fast: { rotate: 95 } },
    hub: { d: circle(H[0], H[1], 1), fill: 1, origin: H },
  },
  loops: {
    // flat out: the needle trembles at the top end
    fast: (t) => ({ needle: { rotate: 2.5 * Math.sin(t / 45) * Math.sin(t / 310) } }),
  },
  transitions: {
    'slow>fast': { needle: { ease: 'outBack' }, hub: { pop: 0.25 } },
    'fast>slow': { needle: { ease: 'inOut' } },
  },
}));

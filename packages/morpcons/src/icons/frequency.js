/** @mc-source  Frequency: low ↔ high — a gentle sine wave tightens into a fast wave with many peaks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob } from '../shapes.js';

// both waves use 9 points (quarter periods of the fast wave), so they morph point for point
const N = 9;
const wave = (periods, amp) =>
  blob(Array.from({ length: N }, (_, i) => {
    const x = 2.5 + (19 * i) / (N - 1);
    return [x, 12 - amp * Math.sin((i / (N - 1)) * periods * Math.PI * 2)];
  }), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'frequency',
  title: 'Frequency',
  category: 'networks',
  tier: 'paid',
  tags: ['frequency', 'band', 'radio', 'wave', 'hz', 'channel'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    wave: { d: wave(1, 6.5), high: { d: wave(2, 6.5) } },
  },
  transitions: {
    'low>high': { wave: { ease: 'inOut' } },
    'high>low': { wave: { ease: 'inOut' } },
  },
}));

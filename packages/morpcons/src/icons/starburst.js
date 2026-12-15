/** @mc-source  Starburst: small ↔ large — the twelve spikes shoot outward and the badge spins half a point to settle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon } from '../shapes.js';

const burst = (R, r) => polygon(...Array.from({ length: 24 }, (_, i) => polar(12, 12, i % 2 ? r : R, -90 + i * 15)));

export default registerMorpCon(defineMorpCon({
  name: 'starburst',
  title: 'Starburst',
  category: 'geometry',
  tier: 'paid',
  tags: ['starburst', 'star shape', 'burst', 'badge', 'points'],
  states: ['small', 'large'],
  duration: 640,
  parts: {
    star: { d: burst(7.5, 5.2), origin: [12, 12], large: { d: burst(10, 6.3), rotate: 15 } },
  },
  timing: {
    star: { span: 1, ease: 'outBack' },
  },
}));

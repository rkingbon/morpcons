/** @mc-source  Leaderboard: idle ↔ climbed — the highlight star hops from the second-place block up onto the top step. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, sparkle } from '../shapes.js';

const podium = polygon([3, 21], [3, 14], [9, 14], [9, 9], [15, 9], [15, 16.5], [21, 16.5], [21, 21]);
const star5 = (cx, cy, R = 2.6, r = 1.15) => polygon(...Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? r : R;
  return [cx + k * Math.cos(a), cy + k * Math.sin(a)];
}));

export default registerMorpCon(defineMorpCon({
  name: 'leaderboard',
  title: 'Leaderboard',
  category: 'games',
  tier: 'free',
  tags: ['leaderboard', 'ranking', 'scores', 'top'],
  states: ['idle', 'climbed'],
  duration: 560,
  parts: {
    podium: { d: podium, climbed: { d: polygon([3, 21], [3, 14.5], [9, 14.5], [9, 8.5], [15, 8.5], [15, 16.5], [21, 16.5], [21, 21]) } },
    star: { d: star5(6, 10.4), fill: 1, climbed: { d: star5(12, 4.9) } },
  },
  transitions: {
    'idle>climbed': { star: { span: 0.8, ease: 'outBack', hop: 3 }, podium: { delay: 0.6, span: 0.4, ease: 'out' } },
    'climbed>idle': { star: { span: 0.8, ease: 'inOut', hop: 2 }, podium: { span: 0.5 } },
  },
}));

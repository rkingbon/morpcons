/** @mc-source  Rating: empty → half → full — the fill sweeps in from the left, full pops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polar, polygon, rect } from '../shapes.js';

const pts = [];
for (let i = 0; i < 10; i++) pts.push(polar(12, 12.6, i % 2 ? 4.3 : 9.6, -90 + i * 36));
const star = polygon(...pts);

export default registerMorpCon(defineMorpCon({
  name: 'rating',
  title: 'Rating',
  category: 'community',
  tier: 'paid',
  tags: ['star', 'rating', 'review', 'favorite', 'half star', 'score', 'feedback', 'full'],
  states: ['empty', 'half', 'full'],
  duration: 480,
  parts: {
    sweep: { role: 'mask', d: rect(12, -2, 26, 28), fill: 1, maskWidth: 0.01, empty: { x: -12 }, half: { x: 0 }, full: { x: 12 } },
    fillStar: { d: star, fill: 1, mask: 'sweep', origin: [12, 12.6] },
    star: { d: star, origin: [12, 12.6] },
  },
  timing: { sweep: { ease: 'out' } },
  transitions: {
    'half>full': { star: { pop: 0.2 }, fillStar: { pop: 0.2 } },
    'empty>full': { star: { pop: 0.2 }, fillStar: { pop: 0.2 } },
    'full>empty': { sweep: { ease: 'inOut' } },
  },
}));

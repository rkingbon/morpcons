/** @mc-source  Compass idle ↔ navigating — the needle swings to a new heading, fills, and keeps wobbling. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'compass',
  title: 'Compass',
  category: 'navigation',
  tier: 'paid',
  tags: ['compass', 'navigate', 'navigation', 'explore', 'direction', 'heading', 'north', 'discover'],
  states: ['idle', 'navigating'],
  duration: 620,
  parts: {
    dial: { d: circle(12, 12, 9) },
    needle: {
      d: polygon([15.6, 8.4], [13.5, 13.5], [8.4, 15.6], [10.5, 10.5]),
      navigating: { rotate: -45, fill: 1 },
    },
  },
  loops: {
    navigating: (t) => ({ needle: { rotate: 6 * Math.sin(t / 260) * (0.6 + 0.4 * Math.sin(t / 900)) } }),
  },
  transitions: {
    'idle>navigating': { needle: { ease: 'spring' } },
    'navigating>idle': { needle: { span: 0.8, ease: 'outBack' } },
  },
}));

/** @mc-source  Wind Direction: north → east → south → west — the needle inside the ring turns a quarter at a time with a small overshoot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'wind-direction',
  title: 'Wind Direction',
  category: 'sky',
  tier: 'free',
  tags: ['wind', 'direction', 'bearing', 'compass', 'forecast'],
  states: ['north', 'east', 'south', 'west'],
  duration: 560,
  parts: {
    ring: { d: circle(12, 12, 9.5) },
    needle: { d: polygon([12, 5.5], [15.5, 17], [12, 14.6], [8.5, 17]), east: { rotate: 90 }, south: { rotate: 180 }, west: { rotate: 270 } },
  },
  timing: { needle: { ease: 'outBack' } },
}));

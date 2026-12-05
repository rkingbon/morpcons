/** @mc-source  North Up: north-up ↔ heading-up — the map tile turns to the heading and the north needle swings with it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const TURN = -35;
const turn = { rotate: 0, 'heading-up': { rotate: TURN } };

export default registerMorpCon(defineMorpCon({
  name: 'north-up',
  title: 'North Up',
  category: 'maps',
  tier: 'paid',
  tags: ['orientation', 'north', 'heading', 'rotate', 'map'],
  states: ['north-up', 'heading-up'],
  duration: 620,
  parts: {
    tile: { d: rect(4.5, 4.5, 15, 15, 2.5), ...turn },
    north: { d: polygon([12, 7], [14.5, 12], [9.5, 12]), fill: 1, ...turn },
    south: { d: line(12, 14.5, 12, 17), ...turn },
  },
  transitions: {
    'north-up>heading-up': { tile: { ease: 'outBack' }, north: { delay: 0.1, span: 0.9, ease: 'spring' }, south: { delay: 0.1, span: 0.9, ease: 'spring' } },
    'heading-up>north-up': { tile: { ease: 'outBack' }, north: { delay: 0.1, span: 0.9, ease: 'spring' }, south: { delay: 0.1, span: 0.9, ease: 'spring' } },
  },
}));

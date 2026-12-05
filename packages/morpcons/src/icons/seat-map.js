/** @mc-source  Seat Map: empty ↔ selected — one seat in the cabin grid pops, fills in and a check is knocked out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

// Seat glyph: rounded seat back on top, square bottom.
const seat = (x, y, w = 5.5, h = 6.5, r = 2) =>
  `M ${x} ${y + h} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h} Z`;
const check = poly([15.4, 16.9], [16.8, 18.2], [18.6, 15.8]);

export default registerMorpCon(defineMorpCon({
  name: 'seat-map',
  title: 'Seat Map',
  category: 'trips',
  tier: 'paid',
  tags: ['seat', 'map', 'select', 'booking', 'cabin'],
  states: ['empty', 'selected'],
  duration: 520,
  parts: {
    tick: { role: 'mask', d: check, maskWidth: 1, draw: 0, selected: { draw: 1 } },
    a1: { d: seat(4, 4) },
    a2: { d: seat(14.5, 4) },
    b1: { d: seat(4, 13.5) },
    b2: { d: seat(14.5, 13.5), origin: [17.25, 16.75], mask: 'tick', selected: { fill: 1 } },
  },
  transitions: {
    'empty>selected': { b2: { span: 0.5, pop: 0.18, ease: 'out' }, tick: { delay: 0.45, span: 0.55, ease: 'out' } },
    'selected>empty': { tick: { span: 0.35 }, b2: { delay: 0.2, span: 0.6 } },
  },
}));

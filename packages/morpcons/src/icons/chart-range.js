/** @mc-source  Range Band: narrow ↔ wide — the shaded band around the centre line widens above and below it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const mid = [[7, 13], [13, 10.5], [19, 8.5]];
const band = (h) => polygon(...mid.map(([x, y]) => [x, y - h]), ...mid.map(([x, y]) => [x, y + h]).reverse());

export default registerMorpCon(defineMorpCon({
  name: 'chart-range',
  title: 'Range Band',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['range', 'band', 'confidence', 'interval', 'min max'],
  states: ['narrow', 'wide'],
  duration: 600,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    band: { d: band(3), fill: 0.15, wide: { d: band(5) } },
    mid: { d: poly(...mid) },
  },
  transitions: {
    'narrow>wide': { band: { span: 0.7, ease: 'outBack' } },
    'wide>narrow': { band: { span: 0.7, ease: 'inOut' } },
  },
}));

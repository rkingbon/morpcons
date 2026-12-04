/** @mc-source  Choropleth Map: empty ↔ shaded — the regions inside the map outline fill with graded shades one after another. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

const west = polygon([3, 5], [10, 3.5], [9, 12], [12, 21], [3, 19]);
const north = polygon([10, 3.5], [21, 6], [19.5, 12.5], [9, 12]);
const south = polygon([9, 12], [19.5, 12.5], [21, 18], [12, 21]);

export default registerMorpCon(defineMorpCon({
  name: 'choropleth',
  title: 'Choropleth Map',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['choropleth', 'map', 'regions', 'geo', 'density'],
  states: ['empty', 'shaded'],
  duration: 620,
  parts: {
    west: { d: west, fill: 0, shaded: { fill: 0.2 } },
    north: { d: north, fill: 0, shaded: { fill: 0.7 } },
    south: { d: south, fill: 0, shaded: { fill: 0.4 } },
  },
  transitions: {
    'empty>shaded': {
      west: { span: 0.5, ease: 'out' },
      south: { delay: 0.2, span: 0.5, ease: 'out' },
      north: { delay: 0.4, span: 0.55, ease: 'out' },
    },
    'shaded>empty': {
      north: { span: 0.5 }, south: { delay: 0.15, span: 0.5 }, west: { delay: 0.3, span: 0.5 },
    },
  },
}));

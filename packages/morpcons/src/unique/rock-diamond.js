/** @mc-source  Rock → Diamond — the rough stone's cracks split away and its lumpy outline is cut into a sparkling gem. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, line, poly, resample, sparkle } from '../shapes.js';

// Cut diamond: flat table, crown corners, point at the bottom. 5 corners → 10 points.
const gem = resample([[7.4, 4.4, 0.1], [16.6, 4.4, 0.1], [21, 9.4, 0.1], [12, 20.8, 0.1], [3, 9.4, 0.1]], 10);
// Rough rock: chunky and angular, wider at the base. 10 points, lined up with the gem.
const rock = align([
  [8.6, 6.2, 0.3], [13.4, 4.8, 0.3], [17.6, 7, 0.35], [20.4, 11.4, 0.3], [20.6, 16.4, 0.3],
  [17.4, 19.4, 0.35], [11.6, 20, 0.3], [6, 19.2, 0.35], [3.4, 15.8, 0.3], [4.4, 10, 0.3],
], gem);

export default registerMorpCon(defineMorpCon({
  name: 'rock-diamond',
  title: 'Rock to Diamond',
  category: 'commerce',
  tier: 'paid',
  tags: ['rock', 'stone', 'diamond', 'gem', 'jewel', 'premium', 'value', 'luxury', 'refine'],
  states: ['rock', 'diamond'],
  duration: 720,
  parts: {
    body: { d: blob(rock), diamond: { d: blob(gem) } },
    crackA: { d: poly([13.4, 4.8], [12.2, 8.6], [14.4, 11.2], [13.2, 14.4]), diamond: { draw: 0, opacity: 0 } },
    crackB: { d: poly([3.4, 15.8], [7, 15], [8.6, 16.8]), diamond: { draw: 0, opacity: 0 } },
    girdle: { d: line(3, 9.4, 21, 9.4), draw: 0, diamond: { draw: 1 } },
    facets: { d: poly([9.6, 4.4], [8.4, 9.4], [12, 20.8], [15.6, 9.4], [14.4, 4.4]), draw: 0, diamond: { draw: 1 } },
    shine: { d: sparkle(19.4, 4, 2, 0.6), fill: 1, scale: 0, origin: [19.4, 4], diamond: { scale: 1 } },
  },
  loops: {
    diamond: (t) => ({ shine: { scale: 1 + 0.18 * Math.sin(t / 260) } }),
  },
  transitions: {
    'rock>diamond': {
      crackA: { span: 0.3 },
      crackB: { span: 0.3 },
      body: { delay: 0.15, span: 0.6, ease: 'inOut' },
      girdle: { delay: 0.55, span: 0.3 },
      facets: { delay: 0.6, span: 0.4 },
      shine: { delay: 0.7, span: 0.3, ease: 'outBack', pop: 0.4 },
    },
    'diamond>rock': {
      shine: { span: 0.2 },
      facets: { span: 0.3 },
      girdle: { span: 0.3 },
      body: { delay: 0.2, span: 0.6, ease: 'inOut' },
      crackA: { delay: 0.7, span: 0.3 },
      crackB: { delay: 0.75, span: 0.25 },
    },
  },
}));

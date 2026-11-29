/** @mc-source  Filter idle ↔ active — the funnel fills with a small pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'filter',
  title: 'Filter',
  category: 'navigation',
  tier: 'free',
  tags: ['filter', 'funnel', 'refine', 'narrow', 'search', 'active', 'facets'],
  states: ['idle', 'active'],
  duration: 420,
  parts: {
    funnel: {
      d: polygon([3, 4], [21, 4], [14, 12.5], [14, 19], [10, 21], [10, 12.5]),
      origin: [12, 12],
      active: { fill: 1 },
    },
  },
  transitions: {
    'idle>active': { funnel: { pop: 0.14, ease: 'out' } },
    'active>idle': { funnel: { span: 0.7 } },
  },
}));

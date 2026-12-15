/** @mc-source  Gem: idle → collected — the gem pops with a turn of its facets and two sparkles flash beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, sparkle } from '../shapes.js';

const outline = polygon([7, 5], [17, 5], [20.5, 9.5], [12, 20], [3.5, 9.5]);
const facets = (k) => poly([3.5, 9.5], [9 + k, 9.5], [12, 5], [15 + k, 9.5], [20.5, 9.5]);
const keel = (k) => line(9 + k, 9.5, 12, 20);

export default registerMorpCon(defineMorpCon({
  name: 'gem',
  title: 'Gem',
  category: 'games',
  tier: 'paid',
  tags: ['gem', 'jewel', 'crystal', 'collect', 'reward'],
  states: ['idle', 'collected'],
  duration: 600,
  parts: {
    body: { d: outline, origin: [12, 12] },
    facets: { d: facets(0), collected: { d: facets(1.5) } },
    keel: { d: keel(0), collected: { d: keel(1.5) } },
    s1: { d: sparkle(20, 3.5, 2.2, 0.6), fill: 1, origin: [20, 3.5], scale: 0, collected: { scale: 1 } },
    s2: { d: sparkle(3.5, 16, 1.6, 0.5), fill: 1, origin: [3.5, 16], scale: 0, collected: { scale: 1 } },
  },
  transitions: {
    'idle>collected': {
      body: { span: 0.5, pop: 0.12 }, facets: { span: 0.6, ease: 'inOut' }, keel: { span: 0.6, ease: 'inOut' },
      s1: { delay: 0.35, span: 0.55, ease: 'outBack' }, s2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'collected>idle': { s1: { span: 0.35 }, s2: { span: 0.35 }, facets: { delay: 0.2, span: 0.6 }, keel: { delay: 0.2, span: 0.6 } },
  },
}));

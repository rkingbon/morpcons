/** @mc-source  Step Chart: low ↔ high — the stair-step line climbs as each tread rises a notch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const xs = [6.5, 11, 15.5, 20];
// one continuous path: tread, riser, tread, riser, tread
const steps = ([a, b, c]) => poly([xs[0], a], [xs[1], a], [xs[1], b], [xs[2], b], [xs[2], c], [xs[3], c]);

export default registerMorpCon(defineMorpCon({
  name: 'chart-step',
  title: 'Step Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['step', 'stairs', 'discrete', 'levels', 'chart'],
  states: ['low', 'high'],
  duration: 600,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    steps: { d: steps([16, 14, 12]), high: { d: steps([15, 10.5, 6]) } },
  },
  transitions: {
    'low>high': { steps: { ease: 'outBack' } },
    'high>low': { steps: { ease: 'inOut' } },
  },
}));

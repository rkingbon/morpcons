/** @mc-source  Traffic Light: red → amber → green — the lit lamp drops down the housing from slot to slot with a small squash. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'traffic-light',
  title: 'Traffic Light',
  category: 'vehicles',
  tier: 'free',
  tags: ['traffic', 'light', 'signal', 'stop', 'go'],
  states: ['red', 'amber', 'green'],
  duration: 480,
  parts: {
    housing: { d: rect(7, 2, 10, 20, 3.5) },
    l1: { d: circle(12, 6.5, 1.6) },
    l2: { d: circle(12, 12, 1.6) },
    l3: { d: circle(12, 17.5, 1.6) },
    lit: { d: circle(12, 6.5, 2.1), fill: 1, amber: { d: circle(12, 12, 2.1) }, green: { d: circle(12, 17.5, 2.1) } },
  },
  transitions: {
    'red>amber': { lit: { ease: 'outBack' } },
    'amber>green': { lit: { ease: 'outBack' } },
    'green>red': { lit: { ease: 'inOut' } },
  },
}));

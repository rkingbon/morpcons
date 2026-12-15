/** @mc-source  Feature Flag: off ↔ on — the toggle knob slides right and the folded flag unfurls and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'feature-flag',
  title: 'Feature Flag',
  category: 'developer',
  tier: 'paid',
  tags: ['feature flag', 'toggle', 'rollout', 'experiment', 'flag', 'release'],
  states: ['off', 'on'],
  duration: 540,
  parts: {
    pole: { d: line(6.5, 3, 6.5, 10) },
    cloth: {
      d: polygon([6.5, 3.5], [13.5, 4], [11.5, 6.75], [13.5, 9.5], [6.5, 9.5]),
      on: { d: polygon([6.5, 3.5], [17, 3.5], [14.5, 6.5], [17, 9.5], [6.5, 9.5]), fill: 1 },
    },
    track: { d: rect(2.5, 13, 19, 8, 4) },
    knob: { d: circle(6.5, 17, 1.25), fill: 1, on: { d: circle(17.5, 17, 1.25) } },
  },
  transitions: {
    'off>on': { knob: { span: 0.6, ease: 'inOut' }, cloth: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'on>off': { cloth: { span: 0.6 }, knob: { delay: 0.2, span: 0.8, ease: 'inOut' } },
  },
}));

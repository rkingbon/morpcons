/** @mc-source  Open Tracking: off ↔ on — a small eye under the envelope's flap blinks open and its pupil appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'mail-tracking',
  title: 'Open Tracking',
  category: 'inbox',
  tier: 'paid',
  tags: ['open tracking', 'read tracking', 'email analytics', 'pixel', 'opens', 'sales'],
  states: ['off', 'on'],
  duration: 480,
  parts: {
    body: { d: rect(2, 4, 20, 16, 2) },
    flap: { d: poly([2, 7], [12, 11.5], [22, 7]) },
    eye: {
      d: 'M 7.5 15.5 Q 12 17.2 16.5 15.5 Q 12 17.2 7.5 15.5',
      on: { d: 'M 7.5 15.5 Q 12 12 16.5 15.5 Q 12 19 7.5 15.5' },
    },
    pupil: { d: circle(12, 15.5, 0.6), origin: [12, 15.5], opacity: 0, scale: 0.3, on: { opacity: 1, scale: 1 } },
  },
  timing: { eye: { span: 0.7, ease: 'outBack' }, pupil: { delay: 0.4, span: 0.6, ease: 'outBack' } },
}));

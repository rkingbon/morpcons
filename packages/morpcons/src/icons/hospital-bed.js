/** @mc-source  Hospital Bed: flat ↔ raised — the head section, with the patient's pillow, tilts up on its hinge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'hospital-bed',
  title: 'Hospital Bed',
  category: 'health',
  tier: 'paid',
  tags: ['bed', 'hospital', 'patient', 'ward', 'admission'],
  states: ['flat', 'raised'],
  duration: 560,
  parts: {
    frame: { d: 'M 3 20 L 3 16.5 L 21 16.5 L 21 20' },
    foot: { d: line(10, 13, 21, 13) },
    head: { d: line(3.5, 13, 10, 13), origin: [10, 13], raised: { rotate: 28 } },
    pillow: { d: circle(6.5, 9.8, 1.8), origin: [10, 13], raised: { rotate: 28 } },
  },
  timing: { head: { ease: 'outBack' }, pillow: { ease: 'outBack' } },
  transitions: {
    'flat>raised': { head: { span: 0.8 }, pillow: { span: 0.8 } },
    'raised>flat': { head: { ease: 'inOut' }, pillow: { ease: 'inOut' } },
  },
}));

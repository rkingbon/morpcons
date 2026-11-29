/** @mc-source  Radio off ↔ on — the inner dot springs in with a pop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'radio',
  title: 'Radio',
  category: 'actions',
  tier: 'free',
  tags: ['radio', 'option', 'select', 'choice', 'on', 'off', 'selected', 'form'],
  states: ['off', 'on'],
  duration: 380,
  parts: {
    ring: { d: circle(12, 12, 9) },
    dot: { d: circle(12, 12, 3.5), fill: 1, scale: 0, opacity: 0, on: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'off>on': { dot: { ease: 'outBack' }, ring: { pop: 0.06 } },
    'on>off': { dot: { ease: 'in', span: 0.7 } },
  },
}));

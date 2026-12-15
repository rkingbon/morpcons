/** @mc-source  Corner Radius: sharp ↔ rounded — the radius handle slides in and the corner rounds off after it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const corner = (r) => {
  const k = 0.5523 * r;
  return `M 4 20 L 4 ${4 + r} C 4 ${4 + r - k} ${4 + r - k} 4 ${4 + r} 4 L 20 4`;
};

export default registerMorpCon(defineMorpCon({
  name: 'corner-radius',
  title: 'Corner Radius',
  category: 'creative',
  tier: 'paid',
  tags: ['corner', 'radius', 'round', 'border'],
  states: ['sharp', 'rounded'],
  duration: 520,
  parts: {
    corner: { d: corner(0.01), rounded: { d: corner(10) } },
    handle: { d: circle(9, 9, 1.4), fill: 1, rounded: { d: circle(12.5, 12.5, 1.4) } },
  },
  timing: {
    handle: { span: 0.7, ease: 'out' },
    corner: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
  transitions: {
    'rounded>sharp': { corner: { span: 0.8, ease: 'out' }, handle: { delay: 0.2, span: 0.8, ease: 'out' } },
  },
}));

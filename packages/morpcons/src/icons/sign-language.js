/** @mc-source  Sign Language: idle ↔ signing — the open hand folds its middle and ring fingers into the "I love you" sign while gesture marks flick out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

// Open hand, palm out (Lucide proportions). Each finger: base → top → round tip → down.
const finger = (xL, xR, top, baseR, baseL) =>
  `M ${xR} ${baseR} L ${xR} ${top} A 2 2 0 0 0 ${xL} ${top} L ${xL} ${baseL}`;
const palm = 'M 18 8 A 2 2 0 1 1 22 8 L 22 14 A 8 8 0 0 1 14 22 L 12 22 C 9.2 22 7.5 21.14 6.01 19.66 L 2.41 16.06 A 2 2 0 0 1 5.24 13.24 L 7 15';

export default registerMorpCon(defineMorpCon({
  name: 'sign-language',
  title: 'Sign Language',
  category: 'inclusive',
  tier: 'free',
  tags: ['sign language', 'asl', 'deaf', 'hands', 'interpreter', 'gesture'],
  states: ['idle', 'signing'],
  duration: 560,
  parts: {
    palm: { d: palm, origin: [14, 22] },
    index: { d: finger(6, 10, 6, 10.5, 14), origin: [14, 22] },
    middle: { d: finger(10, 14, 4, 10, 6), origin: [14, 22], signing: { d: finger(10, 14, 10, 10, 10) } },
    ring: { d: finger(14, 18, 6, 11, 6), origin: [14, 22], signing: { d: finger(14, 18, 11, 11, 11) } },
    mark1: { d: arc(8, 6, 4.2, 215, 245), origin: [8, 6], draw: 0, opacity: 0, signing: { d: arc(8, 6, 4.8, 205, 255), draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>signing': {
      middle: { span: 0.6, ease: 'outBack' },
      ring: { delay: 0.1, span: 0.6, ease: 'outBack' },
      mark1: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'signing>idle': { mark1: { span: 0.35 }, ring: { delay: 0.2, span: 0.7 }, middle: { delay: 0.3, span: 0.7 } },
  },
}));

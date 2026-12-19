/** @mc-source  Lipstick: closed ↔ open — the cap lifts off and floats away, then the angled bullet twists up out of the sleeve. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const bullet = (h) => `M 9.5 12 L 9.5 ${12 - h} L 14.5 ${12 - h - h * 0.55} L 14.5 12`;

export default registerMorpCon(defineMorpCon({
  name: 'lipstick',
  title: 'Lipstick',
  category: 'retail',
  tier: 'paid',
  tags: ['lipstick', 'makeup', 'beauty', 'cosmetics', 'lip'],
  states: ['closed', 'open'],
  duration: 760,
  parts: {
    base: { d: rect(7, 15, 10, 6, 1.5) },
    sleeve: { d: 'M 8.5 15 L 8.5 12 L 15.5 12 L 15.5 15', opacity: 0, open: { opacity: 1 } },
    bullet: { d: bullet(0), opacity: 0, open: { d: bullet(5), opacity: 1 } },
    cap: { d: rect(7, 4, 10, 11, 1.5), origin: [12, 9], open: { y: -6, rotate: 15, opacity: 0 } },
  },
  transitions: {
    'closed>open': {
      cap: { span: 0.5, ease: 'in' }, sleeve: { delay: 0.2, span: 0.25 },
      bullet: { delay: 0.4, span: 0.6, ease: 'outBack', wiggle: 4 },
    },
    'open>closed': {
      bullet: { span: 0.45, ease: 'in' }, sleeve: { delay: 0.45, span: 0.2 },
      cap: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));

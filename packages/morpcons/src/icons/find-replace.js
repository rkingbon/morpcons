/** @mc-source  Find and Replace: idle ↔ replaced — inside the magnifier the A flips away and a B flips in, while a small swap arrow curls round beside the lens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line } from '../shapes.js';

const C = [10, 10];
const AR = [19, 5.6];
const AR_R = 2.6;

export default registerMorpCon(defineMorpCon({
  name: 'find-replace',
  title: 'Find and Replace',
  category: 'text',
  tier: 'paid',
  tags: ['find', 'replace', 'search', 'substitute', 'edit', 'text'],
  states: ['idle', 'replaced'],
  duration: 560,
  parts: {
    lens: { d: circle(C[0], C[1], 6.5) },
    handle: { d: line(14.8, 14.8, 20.5, 20.5) },
    a: { d: 'M 7.6 12.8 L 10 7 L 12.4 12.8 M 8.5 10.9 L 11.5 10.9', origin: C, replaced: { rotate: 90, scale: 0, opacity: 0 } },
    b: {
      d: 'M 8.4 10 H 10.8 A 1.5 1.5 0 0 0 10.8 7 H 8.4 V 13 H 11.1 A 1.5 1.5 0 0 0 11.1 10',
      origin: C, rotate: -90, scale: 0, opacity: 0, replaced: { rotate: 0, scale: 1, opacity: 1 },
    },
    swap: { d: arc(AR[0], AR[1], AR_R, 180, 360), draw: 0, replaced: { draw: 1 } },
    swapHead: { d: arcHead(AR[0], AR[1], AR_R, 360, 2.4), opacity: 0, replaced: { opacity: 1 } },
  },
  transitions: {
    'idle>replaced': {
      a: { span: 0.45, ease: 'in' },
      b: { delay: 0.35, span: 0.65, ease: 'outBack' },
      swap: { span: 0.6, ease: 'out' },
      swapHead: { delay: 0.45, span: 0.2 },
    },
    'replaced>idle': {
      b: { span: 0.45, ease: 'in' },
      a: { delay: 0.35, span: 0.65, ease: 'outBack' },
      swapHead: { span: 0.15 },
      swap: { span: 0.5, ease: 'in' },
    },
  },
}));

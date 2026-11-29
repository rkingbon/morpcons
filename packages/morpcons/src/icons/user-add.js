/** @mc-source  Add user → added — the plus spins away and a check lands beside the person. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const P = [19, 11];
const gone = { rotate: 90, scale: 0.3, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'user-add',
  title: 'Add User',
  category: 'communication',
  tier: 'free',
  tags: ['user', 'add', 'person', 'invite', 'contact', 'friend', 'follow', 'added', 'member'],
  states: ['idle', 'added'],
  revert: { added: 1600 },
  duration: 520,
  parts: {
    head: { d: circle(9, 7, 4), origin: [9, 13] },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', origin: [9, 18] },
    plusV: { d: line(19, 8, 19, 14), origin: P, added: gone },
    plusH: { d: line(16, 11, 22, 11), origin: P, added: gone },
    check: { d: poly([16, 11], [18, 13], [22, 8.5]), draw: 0, origin: P, added: { draw: 1 } },
  },
  transitions: {
    'idle>added': {
      plusV: { span: 0.45, ease: 'in' },
      plusH: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out', pop: 0.25 },
      head: { delay: 0.35, span: 0.5, hop: 1.2 },
    },
    'added>idle': {
      check: { span: 0.35 },
      plusV: { delay: 0.25, span: 0.75, ease: 'outBack' },
      plusH: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
  },
}));

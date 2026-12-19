/** @mc-source  Permission: denied ↔ granted — the raised stop hand tips over into a relaxed open palm and a check pops in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const HAND =
  'M 9.5 21.5 L 9.5 19.5 L 5 15 A 1.5 1.5 0 0 1 7.2 13 L 8.5 14.3 L 8.5 7 A 1.3 1.3 0 0 1 11.1 7 L 11.1 5.5 A 1.3 1.3 0 0 1 13.7 5.5 L 13.7 6.3 A 1.3 1.3 0 0 1 16.3 6.3 L 16.3 15 C 16.3 18.5 14.8 19.5 14.8 21.5';

export default registerMorpCon(defineMorpCon({
  name: 'permission',
  title: 'Permission',
  category: 'privacy',
  tier: 'free',
  tags: ['permission', 'access', 'allow', 'deny', 'grant', 'consent'],
  states: ['denied', 'granted'],
  duration: 680,
  parts: {
    hand: { d: HAND, origin: [12, 21.5], x: 0.6, fill: 1, granted: { x: -2.5, rotate: -22, fill: 0 } },
    check: { d: poly([14.5, 7], [16.8, 9.3], [21, 4.8]), draw: 0, granted: { draw: 1 } },
  },
  transitions: {
    'denied>granted': { hand: { span: 0.65, ease: 'outBack' }, check: { delay: 0.5, span: 0.5, ease: 'out' } },
    'granted>denied': { check: { span: 0.35 }, hand: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));

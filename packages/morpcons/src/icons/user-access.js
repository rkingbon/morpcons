/** @mc-source  User Access: none ↔ granted — a dimmed key at the person's shoulder brightens and turns upright, like turning in a lock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const K = [15.5, 18];
const BOW = circle(K[0], K[1], 2.2);
const BLADE = `${line(17.7, 18, 21.5, 18)} ${line(20, 18, 20, 20)}`;
const turn = { origin: K, granted: { rotate: -90 } };

export default registerMorpCon(defineMorpCon({
  name: 'user-access',
  title: 'User Access',
  category: 'people',
  tier: 'paid',
  tags: ['user access', 'grant access', 'permissions', 'key', 'authorize', 'rights'],
  states: ['none', 'granted'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: `${BOW} ${BLADE}`, fill: 1, maskWidth: 2.4, ...turn },
    head: { d: circle(9, 7, 4), mask: 'm' },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm' },
    bow: { d: BOW, opacity: 0.45, ...turn, granted: { rotate: -90, opacity: 1 } },
    blade: { d: BLADE, opacity: 0.45, ...turn, granted: { rotate: -90, opacity: 1 } },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    bow: { span: 0.8, ease: 'outBack' },
    blade: { span: 0.8, ease: 'outBack' },
  },
}));

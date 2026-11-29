/** @mc-source  Key idle ↔ turned — the key hops and turns a quarter, as if in a lock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const turned = { rotate: 90 };

export default registerMorpCon(defineMorpCon({
  name: 'key',
  title: 'Key',
  category: 'security',
  tier: 'paid',
  tags: ['key', 'access', 'password', 'unlock', 'credentials', 'auth', 'turn', 'login'],
  states: ['idle', 'turned'],
  duration: 560,
  parts: {
    bow: { d: circle(7.5, 15.5, 5.5), turned },
    shaft: { d: line(11.4, 11.6, 21, 2), turned },
    bit: { d: poly([15.5, 7.5], [18.5, 10.5], [21, 8], [18, 5]), turned },
  },
  timing: {
    bow: { ease: 'outBack', hop: 1.5 },
    shaft: { ease: 'outBack', hop: 1.5 },
    bit: { ease: 'outBack', hop: 1.5 },
  },
}));

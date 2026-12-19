/** @mc-source  Key Pair: idle ↔ matched — two facing keys slide together until their teeth interlock. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const A = { origin: [12, 6], matched: { y: 4 } };
const B = { origin: [12, 18], matched: { y: -4 } };

export default registerMorpCon(defineMorpCon({
  name: 'key-pair',
  title: 'Key Pair',
  category: 'privacy',
  tier: 'paid',
  tags: ['key pair', 'public key', 'private key', 'ssh', 'pgp', 'crypto'],
  states: ['idle', 'matched'],
  duration: 560,
  parts: {
    bowA: { d: circle(5, 5, 2.6), ...A },
    combA: { d: 'M 7.6 5 L 19 5 L 19 8.5 M 13 5 L 13 8.5', ...A },
    bowB: { d: circle(19, 19, 2.6), ...B },
    combB: { d: 'M 16.4 19 L 5 19 L 5 15.5 M 10 19 L 10 15.5', ...B },
  },
  timing: { bowA: { ease: 'outBack' }, combA: { ease: 'outBack' }, bowB: { ease: 'outBack' }, combB: { ease: 'outBack' } },
}));

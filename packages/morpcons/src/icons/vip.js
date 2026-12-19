/** @mc-source  VIP: regular ↔ vip — a star rises out from behind the person's head and sparkles as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

const S = [12, 4.8];
const STAR = polygon(...Array.from({ length: 10 }, (_, i) => polar(S[0], S[1], i % 2 ? 1.4 : 3.2, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'vip',
  title: 'VIP',
  category: 'people',
  tier: 'paid',
  tags: ['vip', 'premium member', 'special', 'priority', 'guest', 'star user'],
  states: ['regular', 'vip'],
  duration: 640,
  parts: {
    head: { d: circle(12, 13, 3.2) },
    body: { d: 'M 5.5 21.5 L 5.5 21.2 A 3 3 0 0 1 8.5 18.2 L 15.5 18.2 A 3 3 0 0 1 18.5 21.2 L 18.5 21.5' },
    star: { d: STAR, origin: S, opacity: 0, scale: 0.3, y: 7, vip: { opacity: 1, scale: 1, y: 0, fill: 1, rotate: 72 } },
  },
  timing: { star: { span: 0.7, ease: 'outBack', pop: 0.3 } },
  transitions: { 'vip>regular': { star: { span: 0.55, ease: 'in' } } },
}));

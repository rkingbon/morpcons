/** @mc-source  Pronouns: idle ↔ set — in the speech tag beside the person two words shrink apart and a slash draws between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const Y = 6.5;

export default registerMorpCon(defineMorpCon({
  name: 'pronouns',
  title: 'Pronouns',
  category: 'identity',
  tier: 'paid',
  tags: ['pronouns', 'gender', 'identity', 'profile', 'inclusive', 'she they'],
  states: ['idle', 'set'],
  duration: 560,
  parts: {
    head: { d: circle(6, 14, 2.75) },
    body: { d: 'M 2 21.5 L 2 21.25 A 3 3 0 0 1 5 18.25 L 7 18.25 A 3 3 0 0 1 10 21.25 L 10 21.5' },
    tag: { d: 'M 22 8.5 A 2 2 0 0 1 20 10.5 L 13 10.5 L 10.5 13 L 10.5 10.5 A 2 2 0 0 1 8.5 8.5 L 8.5 4.5 A 2 2 0 0 1 10.5 2.5 L 20 2.5 A 2 2 0 0 1 22 4.5 Z' },
    w1: { d: line(11.5, Y, 14.5, Y), set: { d: line(11.5, Y, 12.75, Y) } },
    w2: { d: line(16, Y, 19, Y), set: { d: line(17.75, Y, 19, Y) } },
    slash: { d: line(16.25, 4.5, 14.25, 8.5), draw: 0, set: { draw: 1 } },
  },
  transitions: {
    'idle>set': { w1: { span: 0.5 }, w2: { span: 0.5 }, slash: { delay: 0.35, span: 0.65, ease: 'out' }, tag: { delay: 0.6, span: 0.4, pop: 0.05 } },
    'set>idle': { slash: { span: 0.45, ease: 'in' }, w1: { delay: 0.3, span: 0.6 }, w2: { delay: 0.3, span: 0.6 } },
  },
}));

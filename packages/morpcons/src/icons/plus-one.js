/** @mc-source  Plus One: idle ↔ added — the plus shrinks left inside the badge and a 1 draws in beside it, with a hop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'plus-one',
  title: 'Plus One',
  category: 'type',
  tier: 'paid',
  tags: ['plus one', '+1', 'increment', 'add', 'count', 'upvote'],
  states: ['idle', 'added'],
  duration: 600,
  revert: { added: 1500 },
  parts: {
    badge: { d: rect(3, 3, 18, 18, 5) },
    h: { d: line(8.5, 12, 15.5, 12), added: { d: line(6.5, 12, 11.5, 12) } },
    v: { d: line(12, 8.5, 12, 15.5), added: { d: line(9, 9, 9, 15) } },
    one: { d: poly([14.5, 10.5], [16.5, 8.5], [16.5, 15.5]), draw: 0, added: { draw: 1 } },
  },
  transitions: {
    'idle>added': {
      h: { span: 0.6, ease: 'inOut' },
      v: { span: 0.6, ease: 'inOut' },
      one: { delay: 0.35, span: 0.55, ease: 'out' },
      badge: { delay: 0.3, span: 0.7, hop: 1 },
    },
    'added>idle': {
      one: { span: 0.4 },
      h: { delay: 0.2, span: 0.7, ease: 'inOut' },
      v: { delay: 0.2, span: 0.7, ease: 'inOut' },
    },
  },
}));

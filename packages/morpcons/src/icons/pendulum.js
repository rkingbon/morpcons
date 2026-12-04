/** @mc-source  Pendulum: still ↔ swinging — the weighted bob swings left and right and its travel arc draws in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pendulum',
  title: 'Pendulum',
  category: 'lab',
  tier: 'paid',
  tags: ['pendulum', 'swing', 'physics', 'motion', 'gravity'],
  states: ['still', 'swinging'],
  duration: 520,
  parts: {
    support: { d: line(6.5, 3, 17.5, 3) },
    string: { d: line(12, 3, 12, 11.5), origin: [12, 3] },
    bob: { d: circle(12, 14, 2.5), origin: [12, 3], fill: 1 },
    trail: { d: arc(12, 3, 17.5, 58, 122), draw: 0, swinging: { draw: 1 } },
  },
  loops: {
    swinging: (t) => {
      const r = 28 * Math.sin(t / 260);
      return { string: { rotate: r }, bob: { rotate: r } };
    },
  },
  transitions: {
    'still>swinging': { trail: { span: 0.7, ease: 'out' } },
    'swinging>still': { trail: { span: 0.5 } },
  },
}));

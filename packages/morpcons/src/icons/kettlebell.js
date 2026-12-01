/** @mc-source  Kettlebell: idle ↔ swinging — the bell swings forward on an arc, leaving a swoosh, and keeps swaying. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc } from '../shapes.js';

const O = [12, 6];

export default registerMorpCon(defineMorpCon({
  name: 'kettlebell',
  title: 'Kettlebell',
  category: 'fitness',
  tier: 'paid',
  tags: ['kettlebell', 'swing', 'workout', 'gym', 'crossfit'],
  states: ['idle', 'swinging'],
  duration: 580,
  parts: {
    handle: { d: 'M 8.6 10.8 L 8.6 7 A 3.4 3.4 0 0 1 15.4 7 L 15.4 10.8', origin: O, swinging: { rotate: -16, x: 1 } },
    body: { d: 'M 7.2 21 A 6.5 6.5 0 1 1 16.8 21 Z', origin: O, swinging: { rotate: -16, x: 1 } },
    trail: { d: arc(12, 6, 13.5, 112, 140), origin: O, draw: 0, opacity: 0, swinging: { draw: 1, opacity: 1 } },
  },
  loops: {
    swinging: (t) => {
      const r = 5 * Math.sin(t / 260);
      return { handle: { rotate: r }, body: { rotate: r }, trail: { rotate: r * 0.5 } };
    },
  },
  transitions: {
    'idle>swinging': {
      handle: { ease: 'spring' },
      body: { ease: 'spring' },
      trail: { delay: 0.2, span: 0.6, ease: 'out' },
    },
    'swinging>idle': {
      trail: { span: 0.35 },
      handle: { ease: 'spring' },
      body: { ease: 'spring' },
    },
  },
}));

/** @mc-source  Push-Up: up ↔ down — the plank bends at the elbows and lowers toward the floor, pivoting on the toes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'push-up',
  title: 'Push-Up',
  category: 'fitness',
  tier: 'paid',
  tags: ['push-up', 'pushup', 'plank', 'bodyweight', 'exercise'],
  states: ['up', 'down'],
  duration: 560,
  parts: {
    floor: { d: line(2.5, 21, 21.5, 21) },
    head: { d: circle(4.6, 9.3, 2), down: { d: circle(4.3, 15, 2) } },
    body: { d: line(7.5, 11.5, 20, 20.5), down: { d: line(7.5, 16.5, 20, 20.5) } },
    arm: { d: poly([7.5, 11.5], [8, 16.25], [8, 20.5]), down: { d: poly([7.5, 16.5], [11, 14.5], [8, 20.5]) } },
  },
  transitions: {
    'up>down': { head: { ease: 'inOut' }, body: { ease: 'inOut' }, arm: { ease: 'inOut' } },
    'down>up': { head: { ease: 'outBack' }, body: { ease: 'outBack' }, arm: { ease: 'outBack' } },
  },
}));

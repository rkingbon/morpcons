/** @mc-source  Dog: idle ↔ wagging — the tail swings up and keeps wagging, the floppy ear perks up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

// Standing dog facing right, one outline from the rump clockwise.
const body = [
  [6.5, 10, 0.6], [13.5, 10], [14.6, 6.2], [16.8, 4.2], [19.6, 5.4], [21.2, 8.2, 0.4], [19, 9.6],
  [17.6, 11.6], [17.6, 13.6], [17.6, 20.5, 0], [15.4, 20.5, 0], [14.8, 15.6], [8.4, 15.6],
  [7.8, 20.5, 0], [5.6, 20.5, 0], [5, 13.4],
];
const tail = (tip) => blob([[5.6, 10.6], [4, 9.2], tip], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'dog',
  title: 'Dog',
  category: 'creatures',
  tier: 'free',
  tags: ['dog', 'pet', 'puppy', 'animal', 'canine'],
  states: ['idle', 'wagging'],
  duration: 520,
  parts: {
    body: { d: blob(body) },
    eye: { d: circle(18, 7.2, 0.9), fill: 1 },
    ear: {
      d: blob([[16.2, 4.6], [14.6, 6.4], [14.8, 9]], { closed: false }),
      wagging: { d: blob([[16.2, 4.6], [15.4, 3], [14.2, 2.4]], { closed: false }) },
    },
    tail: { d: tail([3.4, 6.6]), origin: [5.6, 10.6], wagging: { d: tail([2.6, 5.2]), rotate: 0 } },
  },
  transitions: {
    'idle>wagging': {
      ear: { span: 0.5, ease: 'outBack' },
      tail: { delay: 0.1, span: 0.9, wiggle: 24 },
    },
    'wagging>idle': { ear: { delay: 0.2, span: 0.6 }, tail: { span: 0.7 } },
  },
  loops: {
    wagging: (t) => ({ tail: { rotate: Math.sin(t / 110) * 18 } }),
  },
}));

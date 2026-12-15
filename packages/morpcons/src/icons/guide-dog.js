/** @mc-source  Guide Dog: idle ↔ walking — the dog's legs scissor into a stride and the rigid harness handle tilts back toward its handler. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

// Side view facing right: back, head and snout, chest, belly. Legs are separate strokes.
const body = [
  [5, 10.8, 0.6], [13.4, 10.4], [14.6, 6.6], [16.6, 4.6], [18.6, 5], [19.6, 6.4], [21.4, 7.2, 0.3], [21, 8.8, 0.3], [18.6, 9.2],
  [17.4, 11.6], [16.8, 14.6, 0.5], [6.4, 14.6, 0.5], [4.4, 13],
];
const leg = (x, y, dx) => line(x, y, x + dx, 21);

export default registerMorpCon(defineMorpCon({
  name: 'guide-dog',
  title: 'Guide Dog',
  category: 'inclusive',
  tier: 'paid',
  tags: ['guide dog', 'service animal', 'blind', 'assistance dog', 'harness', 'mobility'],
  states: ['idle', 'walking'],
  duration: 520,
  parts: {
    body: { d: blob(body) },
    eye: { d: circle(18.2, 6.8, 0.8), fill: 1 },
    ear: { d: blob([[16.2, 5], [15.4, 6.6], [15.6, 8.6]], { closed: false }) },
    tail: { d: blob([[4.8, 11], [3.2, 10.2], [2.4, 8.2]], { closed: false }) },
    handle: { d: 'M 12.5 10.4 L 8.5 3.5 M 6.8 4.5 L 10.2 2.5', origin: [12.5, 10.4], walking: { rotate: -12 } },
    backA: { d: leg(7, 14.6, 0), origin: [7, 14.6], walking: { d: leg(7, 14.6, -2.2) } },
    backB: { d: leg(7, 14.6, 0), origin: [7, 14.6], walking: { d: leg(7, 14.6, 2.2) } },
    frontA: { d: leg(15.6, 14.6, 0), origin: [15.6, 14.6], walking: { d: leg(15.6, 14.6, 2.2) } },
    frontB: { d: leg(15.6, 14.6, 0), origin: [15.6, 14.6], walking: { d: leg(15.6, 14.6, -2.2) } },
  },
  transitions: {
    'idle>walking': { handle: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'walking>idle': { handle: { span: 0.7 } },
  },
  loops: {
    walking: (t) => {
      const s = Math.sin(t / 180);
      return {
        backA: { rotate: 10 * s }, backB: { rotate: -10 * s }, frontA: { rotate: 10 * s }, frontB: { rotate: -10 * s },
        body: { y: -0.3 * Math.abs(s) }, eye: { y: -0.3 * Math.abs(s) }, ear: { y: -0.3 * Math.abs(s) }, handle: { rotate: 2 * s },
      };
    },
  },
}));

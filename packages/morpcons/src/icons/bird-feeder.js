/** @mc-source  Bird Feeder: empty ↔ full — seed fills the hanging tube and a small bird lands on the perch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polygon, rect } from '../shapes.js';

const bird = (s) => blob([[16.8, 15.4, 0], [17.4 + 0, 13.2], [19.3, 12.2], [21.2, 13.4], [21.8, 15.4, 0], [19.3, 15.8]]
  .map(([x, y, ...k]) => [19.3 + (x - 19.3) * s, 15.4 + (y - 15.4) * s, ...k]));

export default registerMorpCon(defineMorpCon({
  name: 'bird-feeder',
  title: 'Bird Feeder',
  category: 'outdoors',
  tier: 'paid',
  tags: ['bird', 'feeder', 'seeds', 'garden', 'wildlife'],
  states: ['empty', 'full'],
  duration: 560,
  parts: {
    hang: { d: line(12, 2, 12, 5) },
    cap: { d: polygon([7, 9], [12, 5], [17, 9]) },
    tube: { d: rect(8.5, 9, 7, 12, 1.5) },
    perchL: { d: line(3.5, 17, 8.5, 17) },
    perchR: { d: line(15.5, 17, 20.5, 17) },
    seed: { d: rect(9.5, 19.5, 5, 0.5, 0), fill: 1, opacity: 0, full: { d: rect(9.5, 13, 5, 7, 0), opacity: 1 } },
    bird: { d: bird(1), origin: [19.3, 15.4], fill: 1, scale: 0, opacity: 0, full: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'empty>full': {
      seed: { span: 0.6, ease: 'out' },
      bird: { delay: 0.5, span: 0.5, ease: 'outBack', hop: 0.4 },
    },
    'full>empty': {
      bird: { span: 0.35, ease: 'in' },
      seed: { delay: 0.2, span: 0.7, ease: 'in' },
    },
  },
}));

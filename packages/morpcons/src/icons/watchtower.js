/** @mc-source  Watchtower: off ↔ on — the searchlight on the lookout platform switches on and its beam pans. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const LAMP = [12, 8];
const beam = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), origin: LAMP, draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'watchtower',
  title: 'Watchtower',
  category: 'architecture',
  tier: 'paid',
  tags: ['watchtower', 'lookout', 'tower', 'guard', 'observation'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    roof: { d: polygon([6.5, 5], [12, 2], [17.5, 5]) },
    posts: { d: 'M 8 5 L 8 11 M 16 5 L 16 11' },
    deck: { d: line(5.5, 11, 18.5, 11) },
    legs: { d: 'M 8 11 L 6 21 M 16 11 L 18 21 M 7.1 15.5 L 16.9 15.5' },
    lamp: { d: circle(12, 8, 1.4), on: { fill: 1 } },
    b1: beam(18.5, 6.5, 21.5, 5),
    b2: beam(18.5, 8.5, 21.5, 9.5),
  },
  loops: {
    on: (t) => {
      const s = Math.sin(t / 650);
      return { b1: { rotate: 6 * s }, b2: { rotate: 6 * s } };
    },
  },
  transitions: {
    'off>on': {
      lamp: { span: 0.45, pop: 0.2 },
      b1: { delay: 0.3, span: 0.6, ease: 'out' },
      b2: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>off': {
      b1: { span: 0.45 },
      b2: { span: 0.45 },
      lamp: { delay: 0.35, span: 0.65 },
    },
  },
}));

/** @mc-source  Motorcycle: idle ↔ revving — the bike rears back on its rear wheel and exhaust puffs burst out behind. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, poly } from '../shapes.js';

const O = [5.5, 16.5];
const R = { revving: { rotate: -7 } };
// Seat + tank + engine as one sharp-cornered block.
const body = blob([[4, 11, 0], [9, 11, 0], [11, 9, 0], [14.5, 9, 0], [15.5, 11.5, 0], [12.5, 14, 0], [8.5, 14, 0]]);

export default registerMorpCon(defineMorpCon({
  name: 'motorcycle',
  title: 'Motorcycle',
  category: 'vehicles',
  tier: 'paid',
  tags: ['motorcycle', 'motorbike', 'bike', 'rider'],
  states: ['idle', 'revving'],
  duration: 560,
  parts: {
    rear: { d: circle(5.5, 16.5, 3.5) },
    front: { d: circle(18.5, 16.5, 3.5), origin: O, ...R },
    body: { d: body, origin: O, ...R },
    arm: { d: line(5.5, 16.5, 8.5, 14), origin: O, ...R },
    fork: { d: poly([18.5, 16.5], [15.5, 7], [14, 7]), origin: O, ...R },
    puffA: { d: circle(3, 7.5, 1.5), origin: [4, 10], scale: 0.2, opacity: 0, revving: { scale: 1, opacity: 1 } },
    puffB: { d: circle(6.5, 5, 0.9), fill: 1, origin: [4, 10], scale: 0.2, opacity: 0, revving: { scale: 1, opacity: 1 } },
  },
  loops: {
    revving: (t) => ({
      puffA: { y: -0.5 * Math.abs(Math.sin(t / 220)), scale: 0.9 + 0.1 * Math.cos(t / 220) },
      puffB: { y: -0.6 * Math.abs(Math.sin(t / 260)), opacity: 0.6 + 0.4 * Math.abs(Math.cos(t / 260)) },
    }),
  },
  transitions: {
    'idle>revving': {
      front: { span: 0.6, ease: 'outBack' }, body: { span: 0.6, ease: 'outBack' }, arm: { span: 0.6, ease: 'outBack' }, fork: { span: 0.6, ease: 'outBack' },
      puffA: { delay: 0.3, span: 0.6, ease: 'outBack' }, puffB: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'revving>idle': { puffA: { span: 0.4 }, puffB: { span: 0.4 } },
  },
}));

/** @mc-source  Safe: closed ↔ open — the dial spins a full turn, then the heavy door swings out on its left hinge. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const D = [12, 10.8];

export default registerMorpCon(defineMorpCon({
  name: 'safe',
  title: 'Safe',
  category: 'privacy',
  tier: 'free',
  tags: ['safe', 'vault', 'strongbox', 'secure', 'storage', 'bank'],
  states: ['closed', 'open'],
  duration: 760,
  parts: {
    body: { d: rect(3, 3, 18, 15.5, 2) },
    feet: { d: `${line(6.5, 18.5, 6.5, 21)} ${line(17.5, 18.5, 17.5, 21)}` },
    shelf: { d: line(9, 11, 18, 11), opacity: 0, open: { opacity: 1 } },
    door: {
      d: polygon([6, 6], [18, 6], [18, 15.5], [6, 15.5]),
      open: { d: polygon([6, 6], [2, 4.2], [2, 17.3], [6, 15.5]) },
    },
    dial: { d: circle(D[0], D[1], 2.6), origin: D, open: { opacity: 0, rotate: 360 } },
    tick: { d: line(D[0], D[1], D[0], D[1] - 2.6), origin: D, open: { opacity: 0, rotate: 360 } },
  },
  transitions: {
    'closed>open': {
      dial: { span: 0.55, ease: 'inOut' }, tick: { span: 0.55, ease: 'inOut' },
      door: { delay: 0.45, span: 0.55, ease: 'outBack' }, shelf: { delay: 0.6, span: 0.4 },
    },
    'open>closed': {
      shelf: { span: 0.3 }, door: { span: 0.55, ease: 'in' },
      dial: { delay: 0.45, span: 0.55 }, tick: { delay: 0.45, span: 0.55 },
    },
  },
}));

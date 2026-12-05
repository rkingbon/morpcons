/** @mc-source  Ship: docked ↔ sailing — smoke puffs rise from the funnel and the flat water line rolls into waves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, rect } from '../shapes.js';

const wave = (h) => blob([[2.5, 21], [6.5, 21 - h], [10.5, 21], [14.5, 21 - h], [18.5, 21], [21.5, 21 - h * 0.6]], { closed: false });
const SHIP = ['hull', 'deck', 'funnel'];

export default registerMorpCon(defineMorpCon({
  name: 'ship',
  title: 'Ship',
  category: 'vehicles',
  tier: 'paid',
  tags: ['ship', 'cruise', 'ferry', 'liner', 'sea'],
  states: ['docked', 'sailing'],
  duration: 620,
  parts: {
    hull: { d: blob([[2.5, 13, 0], [21.5, 13, 0], [19, 18, 0], [5, 18, 0]]) },
    deck: { d: rect(6, 9, 11, 4, 1) },
    funnel: { d: 'M 13 9 L 13 6 L 16 6 L 16 9' },
    puffA: { d: circle(16.5, 3.5, 1.3), origin: [14.5, 6], opacity: 0, scale: 0.2, sailing: { opacity: 1, scale: 1 } },
    puffB: { d: circle(19.5, 3, 0.9), fill: 1, origin: [14.5, 6], opacity: 0, scale: 0.2, sailing: { opacity: 1, scale: 1 } },
    wave: { d: wave(0), sailing: { d: wave(1.4) } },
  },
  loops: {
    sailing: (t) => {
      const r = { rotate: 1.2 * Math.sin(t / 420), y: 0.3 * Math.sin(t / 420 + 1) };
      return {
        ...Object.fromEntries(SHIP.map((k) => [k, r])),
        puffA: { y: -0.4 * Math.abs(Math.sin(t / 300)) }, puffB: { opacity: 0.55 + 0.45 * Math.abs(Math.cos(t / 300)) },
        wave: { x: 0.6 * Math.sin(t / 420) },
      };
    },
  },
  transitions: {
    'docked>sailing': { wave: { ease: 'out' }, puffA: { delay: 0.2, span: 0.6, ease: 'outBack' }, puffB: { delay: 0.45, span: 0.55, ease: 'outBack' } },
    'sailing>docked': { puffA: { span: 0.45 }, puffB: { span: 0.45 }, wave: { delay: 0.2, span: 0.8 } },
  },
}));

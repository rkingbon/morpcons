/** @mc-source  Hot Air Balloon: grounded ↔ flying — the burner flame flickers up into the envelope and the balloon lifts off the ground with its basket. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

const env = blob([[12, 2.5], [18.3, 6.5], [17, 11.5], [13.5, 14.5, 0], [10.5, 14.5, 0], [7, 11.5], [5.7, 6.5]]);
const UP = ['env', 'gore', 'ropeL', 'ropeR', 'basket', 'flame'];
const rise = { flying: { y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'hot-air-balloon',
  title: 'Hot Air Balloon',
  category: 'vehicles',
  tier: 'paid',
  tags: ['hot', 'air', 'balloon', 'flight', 'ride', 'sky'],
  states: ['grounded', 'flying'],
  duration: 700,
  parts: {
    env: { d: env, y: 1.5, ...rise },
    gore: { d: 'M 12 2.5 C 9.3 6 9.3 11 10.5 14.5', y: 1.5, ...rise },
    ropeL: { d: line(10.5, 14.5, 10.5, 17), y: 1.5, ...rise },
    ropeR: { d: line(13.5, 14.5, 13.5, 17), y: 1.5, ...rise },
    basket: { d: rect(10, 17, 4, 3, 0.6), y: 1.5, ...rise },
    flame: { d: blob([[13.2, 9.8, 0], [14.2, 12], [13.2, 13], [12.2, 12]]), fill: 1, origin: [13.2, 13], y: 1.5, opacity: 0, scale: 0.2, flying: { y: 0, opacity: 1, scale: 1 } },
    ground: { d: line(5, 21.5, 19, 21.5), flying: { d: line(9.5, 21.5, 14.5, 21.5), opacity: 0 } },
  },
  loops: {
    flying: (t) => {
      const y = -0.5 * Math.sin(t / 500);
      return { ...Object.fromEntries(UP.map((k) => [k, { y }])), flame: { y, scale: 0.8 + 0.2 * Math.abs(Math.sin(t / 90)) } };
    },
  },
  transitions: {
    'grounded>flying': {
      flame: { span: 0.4, ease: 'outBack' },
      ...Object.fromEntries(['env', 'gore', 'ropeL', 'ropeR', 'basket'].map((k) => [k, { delay: 0.3, span: 0.7, ease: 'out' }])),
      ground: { delay: 0.3, span: 0.7 },
    },
    'flying>grounded': {
      ...Object.fromEntries(['env', 'gore', 'ropeL', 'ropeR', 'basket'].map((k) => [k, { span: 0.75, ease: 'inOut' }])),
      ground: { delay: 0.4, span: 0.6 }, flame: { delay: 0.5, span: 0.5 },
    },
  },
}));

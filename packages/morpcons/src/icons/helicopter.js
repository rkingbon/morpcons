/** @mc-source  Helicopter: idle ↔ flying — the rotor spins up into a blur and the body lifts off its skids, leaving a shadow on the ground. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// Bubble cabin facing right with a tail boom to the left.
const cabin = 'M 9.5 9 C 9.5 8.4 9.9 8 10.5 8 L 15 8 C 17.8 8 20 10.2 20 13 C 20 14.7 18.7 16 17 16 L 10.5 16 C 9.9 16 9.5 15.6 9.5 15 Z';
const LIFT = ['cabin', 'tail', 'mast', 'rotor', 'skid'];

export default registerMorpCon(defineMorpCon({
  name: 'helicopter',
  title: 'Helicopter',
  category: 'vehicles',
  tier: 'paid',
  tags: ['helicopter', 'chopper', 'rotor', 'air', 'flight'],
  states: ['idle', 'flying'],
  duration: 640,
  parts: {
    cabin: { d: cabin, y: 1.5, flying: { y: -0.5 } },
    tail: { d: poly([9.5, 11], [3, 10], [2.5, 7.5]), y: 1.5, flying: { y: -0.5 } },
    mast: { d: line(13.5, 8, 13.5, 5), y: 1.5, flying: { y: -0.5 } },
    rotor: { d: line(6, 5, 21, 5), origin: [13.5, 5], y: 1.5, flying: { y: -0.5 } },
    skid: { d: 'M 10 19 L 18.5 19 M 12 16 L 11.5 19 M 16 16 L 16.5 19', y: 1.5, flying: { y: -0.5 } },
    shadow: { d: line(11, 21.5, 17.5, 21.5), opacity: 0, draw: 0, flying: { opacity: 0.45, draw: 1 } },
  },
  loops: {
    flying: (t) => ({ rotor: { scale: 0.62 + 0.38 * Math.abs(Math.cos(t / 60)) }, ...Object.fromEntries(LIFT.map((k) => [k, { y: -0.35 * Math.sin(t / 300) }])) }),
  },
  transitions: {
    'idle>flying': {
      ...Object.fromEntries(['cabin', 'tail', 'mast', 'skid'].map((k) => [k, { delay: 0.3, span: 0.7, ease: 'out' }])),
      rotor: { delay: 0.3, span: 0.7, ease: 'out' },
      shadow: { delay: 0.35, span: 0.65 },
    },
    'flying>idle': {
      ...Object.fromEntries(LIFT.map((k) => [k, { span: 0.75, ease: 'inOut' }])),
      shadow: { span: 0.6 },
    },
  },
}));

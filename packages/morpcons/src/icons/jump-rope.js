/** @mc-source  Jump Rope: idle ↔ jumping — the rope swings from under the handles, flattens edge-on and loops over the top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const FIG = ['head', 'torso', 'arms', 'legs'];

export default registerMorpCon(defineMorpCon({
  name: 'jump-rope',
  title: 'Jump Rope',
  category: 'fitness',
  tier: 'paid',
  tags: ['jump', 'rope', 'skipping', 'cardio', 'warmup'],
  states: ['idle', 'jumping'],
  duration: 620,
  parts: {
    rope: { d: 'M 5 15 C 5 23.5 19 23.5 19 15', jumping: { d: 'M 5 9 C 5 1 19 1 19 9' } },
    handleL: { d: rect(3.5, 9, 3, 6, 1.5), origin: [5, 12] },
    handleR: { d: rect(17.5, 9, 3, 6, 1.5), origin: [19, 12] },
    head: { d: circle(12, 7.6, 1.8) },
    torso: { d: line(12, 11, 12, 15.5) },
    arms: { d: poly([7.5, 12.5], [12, 11.2], [16.5, 12.5]) },
    legs: { d: poly([10.5, 19.5], [12, 15.5], [13.5, 19.5]), jumping: { d: poly([10.2, 18.5], [12, 15.5], [13.8, 18.5]) } },
  },
  transitions: {
    'idle>jumping': { rope: { ease: 'inOut' }, handleL: { hop: 1.8 }, handleR: { hop: 1.8 }, ...Object.fromEntries(FIG.map((k) => [k, { hop: 1.8 }])) },
    'jumping>idle': { rope: { ease: 'inOut' } },
  },
}));

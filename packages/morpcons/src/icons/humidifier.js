/** @mc-source  Humidifier: off ↔ on — the water drop on the body fills and a soft mist plume curls up out of the top nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const mist = (x) => `M ${x} 6 C ${x - 1.4} 5 ${x + 1.4} 3.8 ${x} 2.5`;
const curl = (x) => ({ d: mist(x), origin: [x, 6], draw: 0, opacity: 0, on: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'humidifier',
  title: 'Humidifier',
  category: 'household',
  tier: 'paid',
  tags: ['humidifier', 'mist', 'moisture', 'air', 'diffuser'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    body: { d: 'M 5.5 21 L 18.5 21 C 18.5 14 16.5 10.5 12 10.5 C 7.5 10.5 5.5 14 5.5 21 Z' },
    nozzle: { d: rect(10, 8, 4, 2.5, 0.8) },
    drop: {
      d: 'M 12 13.6 C 12.9 14.8 14 15.9 14 17 C 14 18.1 13.1 18.9 12 18.9 C 10.9 18.9 10 18.1 10 17 C 10 15.9 11.1 14.8 12 13.6 Z',
      origin: [12, 17],
      on: { fill: 1 },
    },
    m0: curl(10.3),
    m1: curl(13.7),
  },
  loops: {
    on: (t) => ({
      m0: { y: -0.6 * Math.sin(t / 340), opacity: 0.75 + 0.25 * Math.cos(t / 340) },
      m1: { y: -0.6 * Math.sin(t / 340 + 1.4), opacity: 0.75 + 0.25 * Math.cos(t / 340 + 1.4) },
    }),
  },
  transitions: {
    'off>on': {
      drop: { span: 0.4, pop: 0.25 },
      m0: { delay: 0.3, span: 0.6, ease: 'out' },
      m1: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'on>off': { m0: { span: 0.5 }, m1: { span: 0.5 }, drop: { delay: 0.4, span: 0.6 } },
  },
}));

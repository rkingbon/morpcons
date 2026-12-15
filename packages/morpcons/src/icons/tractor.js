/** @mc-source  Tractor: idle ↔ plowing — the big rear wheel turns, the tractor chugs and soil clods trail off behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const body = 'M 6 10.5 L 6 4 L 11.5 4 L 13 10.5 L 19.5 10.5 C 20.1 10.5 20.5 10.9 20.5 11.5 L 20.5 15';
const W = [9, 15.5];
const BODY = ['body', 'pipe', 'chassis'];

export default registerMorpCon(defineMorpCon({
  name: 'tractor',
  title: 'Tractor',
  category: 'vehicles',
  tier: 'paid',
  tags: ['tractor', 'farm', 'agriculture', 'plow'],
  states: ['idle', 'plowing'],
  duration: 600,
  parts: {
    body: { d: body, origin: [12, 16] },
    pipe: { d: line(16.5, 10.5, 16.5, 7.5), origin: [12, 16] },
    chassis: { d: line(14, 15.5, 16, 15.5), origin: [12, 16] },
    rear: { d: circle(9, 15.5, 5) },
    spoke: { d: line(9, 13, 9, 18), origin: W, plowing: { rotate: 180 } },
    front: { d: circle(18.5, 18, 2.5) },
    soilA: { d: line(3, 21, 3, 21), opacity: 0, plowing: { d: line(1.5, 21, 3.5, 21), opacity: 1 } },
    soilB: { d: line(2.5, 18.5, 2.5, 18.5), opacity: 0, plowing: { d: line(2, 18.5, 2.5, 18.5), opacity: 1 } },
  },
  loops: {
    plowing: (t) => ({
      spoke: { rotate: (t / 6) % 360 },
      body: { y: -0.25 * Math.abs(Math.sin(t / 120)) },
      pipe: { y: -0.4 * Math.abs(Math.sin(t / 120)) },
      soilA: { x: -0.6 * Math.abs(Math.sin(t / 210)) },
      soilB: { x: -0.6 * Math.abs(Math.cos(t / 210)), y: -0.4 * Math.abs(Math.cos(t / 210)) },
    }),
  },
  transitions: {
    'idle>plowing': {
      spoke: { ease: 'in' },
      ...Object.fromEntries(BODY.map((k) => [k, { span: 0.6, wiggle: 1.5 }])),
      soilA: { delay: 0.4, span: 0.6, ease: 'out' }, soilB: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'plowing>idle': { soilA: { span: 0.35 }, soilB: { span: 0.35 }, spoke: { ease: 'out' } },
  },
}));

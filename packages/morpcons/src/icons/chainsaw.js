/** @mc-source  Chainsaw: idle ↔ running — the motor body shudders and the cutting teeth run along the top of the guide bar. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const BAR_Y = 10.5;
const GAP = 3;
const T0 = 13; // first tooth x
const tooth = (x) => poly([x, BAR_Y], [x + 0.9, BAR_Y - 1.5], [x + 1.6, BAR_Y]);
const handle = 'M 5 9 L 5 6.5 C 5 5.7 5.7 5 6.5 5 L 10 5 C 10.8 5 11.5 5.7 11.5 6.5 L 11.5 9';
const motor = ['body', 'handle'];

export default registerMorpCon(defineMorpCon({
  name: 'chainsaw',
  title: 'Chainsaw',
  category: 'workshop',
  tier: 'paid',
  tags: ['chainsaw', 'cut', 'tree', 'saw'],
  states: ['idle', 'running'],
  duration: 480,
  parts: {
    body: { d: rect(3, 9, 9.5, 7.5, 2) },
    handle: { d: handle },
    bar: { d: rect(12.5, BAR_Y, 8.5, 4, 2) },
    t0: { d: tooth(T0) },
    t1: { d: tooth(T0 + GAP) },
    t2: { d: tooth(T0 + 2 * GAP) },
  },
  loops: {
    running: (t) => {
      const p = (t / 160) % 1;
      const y = 0.3 * Math.sin(t / 20);
      const out = Object.fromEntries(motor.map((k) => [k, { y }]));
      // teeth march right by one gap and wrap; the lead tooth fades in, the last fades out
      out.t0 = { x: GAP * p, opacity: p };
      out.t1 = { x: GAP * p };
      out.t2 = { x: GAP * p * 0.55, opacity: 1 - p };
      return out;
    },
  },
}));

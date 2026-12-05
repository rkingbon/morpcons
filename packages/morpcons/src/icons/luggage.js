/** @mc-source  Luggage: idle ↔ rolling — the trolley handle telescopes up and the case tips back onto its wheels to roll. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

// Everything tips around the wheel axle, so the case leans back as one object.
const o = { origin: [12, 20.5] };
const tilt = { rotate: -12 };

export default registerMorpCon(defineMorpCon({
  name: 'luggage',
  title: 'Luggage',
  category: 'trips',
  tier: 'free',
  tags: ['luggage', 'suitcase', 'travel', 'trolley', 'bag'],
  states: ['idle', 'rolling'],
  duration: 560,
  parts: {
    handle: { d: poly([10, 8], [10, 5.5], [14, 5.5], [14, 8]), ...o, rolling: { d: poly([10, 8], [10, 2.5], [14, 2.5], [14, 8]), ...tilt } },
    body: { d: rect(6, 8, 12, 11, 2), ...o, rolling: tilt },
    stripeL: { d: line(9.5, 11, 9.5, 16), ...o, rolling: tilt },
    stripeR: { d: line(14.5, 11, 14.5, 16), ...o, rolling: tilt },
    wheelL: { d: circle(8.5, 21, 0.9), fill: 1, ...o, rolling: tilt },
    wheelR: { d: circle(15.5, 21, 0.9), fill: 1, ...o, rolling: tilt },
  },
  loops: {
    rolling: (t) => {
      const b = { y: -0.35 * Math.abs(Math.sin(t / 110)) };
      return { handle: b, body: b, stripeL: b, stripeR: b };
    },
  },
  transitions: {
    'idle>rolling': {
      handle: { span: 0.55, ease: 'out' },
      body: { delay: 0.35, span: 0.65, ease: 'outBack' }, stripeL: { delay: 0.35, span: 0.65, ease: 'outBack' },
      stripeR: { delay: 0.35, span: 0.65, ease: 'outBack' }, wheelL: { delay: 0.35, span: 0.65, ease: 'outBack' },
      wheelR: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'rolling>idle': {
      handle: { delay: 0.4, span: 0.6, ease: 'inOut' },
      body: { span: 0.6, ease: 'out' }, stripeL: { span: 0.6, ease: 'out' }, stripeR: { span: 0.6, ease: 'out' },
      wheelL: { span: 0.6, ease: 'out' }, wheelR: { span: 0.6, ease: 'out' },
    },
  },
}));

/** @mc-source  Oven: off ↔ heating — the dial knob turns, the door window warms up and two heat waves rise inside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const wave = (x) => `M ${x} 16.2 C ${x - 1.2} 15 ${x + 1.2} 13.6 ${x} 12.4`;
const heat = (x) => ({ d: wave(x), origin: [x, 16.2], draw: 0, opacity: 0, heating: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'oven',
  title: 'Oven',
  category: 'household',
  tier: 'paid',
  tags: ['oven', 'bake', 'kitchen', 'appliance', 'roast'],
  states: ['off', 'heating'],
  duration: 600,
  parts: {
    body: { d: rect(3, 3, 18, 18, 2.5) },
    panel: { d: line(3, 8, 21, 8) },
    knob: { d: line(7, 4.6, 7, 6.4), origin: [7, 5.5], heating: { rotate: 90 } },
    dot: { d: circle(11, 5.5, 0.5), fill: 1 },
    lamp: { d: circle(17, 5.5, 0.5), fill: 1, opacity: 0.3, heating: { opacity: 1 } },
    window: { d: rect(6.5, 11, 11, 7, 1.5), heating: { fill: 0.18 } },
    w0: heat(10),
    w1: heat(14),
  },
  loops: {
    heating: (t) => ({
      w0: { y: -0.4 * Math.sin(t / 300), opacity: 0.75 + 0.25 * Math.cos(t / 300) },
      w1: { y: -0.4 * Math.sin(t / 300 + 1.5), opacity: 0.75 + 0.25 * Math.cos(t / 300 + 1.5) },
    }),
  },
  transitions: {
    'off>heating': {
      knob: { span: 0.4, ease: 'outBack' },
      lamp: { delay: 0.2, span: 0.3 },
      window: { delay: 0.25, span: 0.6 },
      w0: { delay: 0.4, span: 0.6, ease: 'out' },
      w1: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'heating>off': {
      w0: { span: 0.4 }, w1: { span: 0.4 },
      window: { delay: 0.2, span: 0.6 },
      knob: { delay: 0.4, span: 0.6 },
      lamp: { delay: 0.5, span: 0.5 },
    },
  },
}));

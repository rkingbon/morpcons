/** @mc-source  Escalator: idle ↔ moving — the step notches glide up the incline and an up arrow shows the direction. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const STEP = 2.5;
// One step notch sitting on the incline line x + y = 24.5, centred at x = c.
const notch = (c) => poly([c - 1.5, 25.25 - c], [c, 25.25 - c], [c, 23.75 - c]);
const CS = [10.5, 13, 15.5];

const notches = {};
CS.forEach((c, i) => {
  notches[`n${i}`] = { d: notch(c) };
});

export default registerMorpCon(defineMorpCon({
  name: 'escalator',
  title: 'Escalator',
  category: 'architecture',
  tier: 'paid',
  tags: ['escalator', 'moving', 'stairs', 'mall', 'station'],
  states: ['idle', 'moving'],
  duration: 520,
  parts: {
    rail: { d: poly([2.5, 14.5], [6, 14.5], [15, 5.5], [21.5, 5.5]) },
    belt: { d: poly([2.5, 20.5], [8.5, 20.5], [17.5, 11.5], [21.5, 11.5]) },
    ...notches,
    arrow: {
      d: 'M 14.5 21 L 19.5 16 M 16 16 L 19.5 16 L 19.5 19.5',
      origin: [17, 18.5],
      draw: 0,
      opacity: 0,
      moving: { draw: 1, opacity: 1 },
    },
  },
  loops: {
    moving: (t) => {
      const p = (t / 700) % 1;
      const o = p * STEP;
      return {
        n0: { x: o, y: -o, opacity: Math.min(1, p * 3) },
        n1: { x: o, y: -o },
        n2: { x: o, y: -o, opacity: Math.min(1, (1 - p) * 3) },
      };
    },
  },
  transitions: {
    'idle>moving': { arrow: { span: 0.7, ease: 'out' } },
    'moving>idle': { arrow: { span: 0.6 } },
  },
}));

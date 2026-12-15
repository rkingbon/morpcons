/** @mc-source  High Voltage: idle ↔ hazard — the bolt inside the warning triangle flashes solid and small sparks fly off its sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const TRI = 'M 10.3 4 C 11.1 2.7 12.9 2.7 13.7 4 L 21.2 17.5 C 21.9 18.8 21 20.5 19.5 20.5 L 4.5 20.5 C 3 20.5 2.1 18.8 2.8 17.5 Z';
const spark = (x1, y1, x2, y2, dx, dy) => ({
  d: line(x1, y1, x2, y2), draw: 0, opacity: 0, x: -dx, y: -dy,
  hazard: { draw: 1, opacity: 1, x: 0, y: 0 },
});

export default registerMorpCon(defineMorpCon({
  name: 'high-voltage',
  title: 'High Voltage',
  category: 'alerts',
  tier: 'paid',
  tags: ['high voltage', 'electric hazard', 'danger', 'shock', 'warning', 'power'],
  states: ['idle', 'hazard'],
  duration: 640,
  parts: {
    tri: { d: TRI },
    bolt: {
      d: polygon([13, 8], [9.5, 13.8], [12.2, 13.8], [11, 18], [14.8, 12], [12.1, 12]),
      origin: [12, 13], hazard: { fill: 1 },
    },
    sL1: spark(6.2, 6.2, 4.4, 4.6, 1, 1),
    sL2: spark(3.6, 10.8, 2, 10.2, 1, 0),
    sR1: spark(17.8, 6.2, 19.6, 4.6, -1, 1),
    sR2: spark(20.4, 10.8, 22, 10.2, -1, 0),
  },
  loops: {
    hazard: (t) => {
      const f = Math.sin(t / 70) > 0.6 ? 0.55 : 1;
      const s = (o) => ({ opacity: 0.5 + 0.5 * Math.abs(Math.sin(t / 160 + o)) });
      return { bolt: { opacity: f }, sL1: s(0), sL2: s(1.2), sR1: s(0.6), sR2: s(1.8) };
    },
  },
  timing: {
    bolt: { span: 0.4 },
    sL1: { delay: 0.25, span: 0.5, ease: 'out' }, sR1: { delay: 0.25, span: 0.5, ease: 'out' },
    sL2: { delay: 0.4, span: 0.5, ease: 'out' }, sR2: { delay: 0.4, span: 0.5, ease: 'out' },
  },
  transitions: { 'idle>hazard': { bolt: { span: 0.4, pop: 0.2, flash: 1 } } },
}));

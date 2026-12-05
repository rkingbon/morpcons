/** @mc-source  Coffee Machine: idle ↔ brewing — the power light comes on and a stream runs from the spout down into the cup. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'coffee-machine',
  title: 'Coffee Machine',
  category: 'household',
  tier: 'paid',
  tags: ['coffee', 'machine', 'espresso', 'brew', 'kitchen'],
  states: ['idle', 'brewing'],
  duration: 600,
  parts: {
    frame: { d: 'M 3 21 L 20.5 21 L 20.5 5 C 20.5 3.9 19.6 3 18.5 3 L 5.5 3 C 4.4 3 3.5 3.9 3.5 5 L 3.5 6.5 C 3.5 7.6 4.4 8.5 5.5 8.5 L 16.5 8.5' },
    column: { d: line(16.5, 8.5, 16.5, 21) },
    led: { d: circle(18.5, 12, 0.5), origin: [18.5, 12], fill: 1, opacity: 0.3, brewing: { opacity: 1 } },
    spout: { d: line(9, 8.5, 9, 10) },
    cup: { d: 'M 6.3 21 L 6 14.5 L 12 14.5 L 11.7 21 M 12 15.8 C 14.4 15.8 14.4 19.2 11.8 19.2' },
    stream: { d: line(9, 11.8, 9, 12.8), draw: 0, opacity: 0, brewing: { draw: 1, opacity: 1 } },
  },
  loops: {
    brewing: (t) => ({ stream: { opacity: 0.7 + 0.3 * Math.sin(t / 120) } }),
  },
  transitions: {
    'idle>brewing': { led: { span: 0.3, pop: 0.5 }, stream: { delay: 0.3, span: 0.5, ease: 'in' } },
    'brewing>idle': { stream: { span: 0.4 }, led: { delay: 0.4, span: 0.6 } },
  },
}));

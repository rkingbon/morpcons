/** @mc-source  Vibrate: off ↔ on — zigzag buzz lines draw in on both sides and the phone shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'vibrate',
  title: 'Vibrate',
  category: 'hardware',
  tier: 'paid',
  tags: ['vibrate', 'haptics', 'silent', 'buzz', 'phone', 'mode'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    phone: { d: rect(8, 3, 8, 18, 2) },
    home: { d: line(11, 17.5, 13, 17.5) },
    zigL: { d: poly([3, 8], [5, 10], [3, 12], [5, 14], [3, 16]), draw: 0, on: { draw: 1 } },
    zigR: { d: poly([21, 8], [19, 10], [21, 12], [19, 14], [21, 16]), draw: 0, on: { draw: 1 } },
  },
  transitions: {
    'off>on': {
      phone: { shake: 1 },
      home: { shake: 1 },
      zigL: { delay: 0.2, span: 0.6, ease: 'out' },
      zigR: { delay: 0.2, span: 0.6, ease: 'out' },
    },
    'on>off': { zigL: { span: 0.5 }, zigR: { span: 0.5 } },
  },
  loops: {
    on: (t) => {
      const p = t % 1200;
      const buzz = p < 450 ? 0.6 * Math.sin(p / 18) * Math.sin((p / 450) * Math.PI) : 0;
      return { phone: { x: buzz }, home: { x: buzz } };
    },
  },
}));

/** @mc-source  Check-In: idle ↔ checked — the pin bounces and a check mark draws in where its dot was. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const pin = 'M 12 21.5 C 9.5 19.2 5 14.8 5 9.5 A 7 7 0 0 1 19 9.5 C 19 14.8 14.5 19.2 12 21.5 Z';
const C = [12, 9.5];

export default registerMorpCon(defineMorpCon({
  name: 'check-in',
  title: 'Check-In',
  category: 'maps',
  tier: 'free',
  tags: ['check', 'in', 'visit', 'place', 'arrive', 'social'],
  states: ['idle', 'checked'],
  duration: 560,
  parts: {
    pin: { d: pin, origin: [12, 21.5] },
    dot: { d: circle(12, 9.5, 2.5), origin: C, checked: { scale: 0, opacity: 0 } },
    check: { d: poly([9, 9.8], [11.2, 12], [15.2, 7.6]), draw: 0, checked: { draw: 1 } },
  },
  transitions: {
    'idle>checked': {
      pin: { hop: 2, ease: 'out' },
      dot: { span: 0.35 },
      check: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'checked>idle': { check: { span: 0.4 }, dot: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

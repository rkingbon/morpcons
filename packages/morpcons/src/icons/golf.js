/** @mc-source  Golf: idle ↔ putted — the ball rolls along the green and drops into the cup beside the flag. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'golf',
  title: 'Golf',
  category: 'fitness',
  tier: 'paid',
  tags: ['golf', 'putt', 'hole', 'flag', 'course'],
  states: ['idle', 'putted'],
  duration: 600,
  parts: {
    green: { d: 'M 3 18.5 L 9.5 18.5 L 10 21.5 L 14 21.5 L 14.5 18.5 L 21 18.5' },
    pole: { d: line(17.5, 3, 17.5, 18.5) },
    flag: { d: polygon([17.5, 3], [21.5, 5], [17.5, 7]), putted: { d: polygon([17.5, 3], [21.5, 4.5], [17.5, 7]) } },
    ball: { d: circle(6, 15.5, 1.5), fill: 1, putted: { d: circle(12, 19.5, 1) } },
  },
  transitions: {
    'idle>putted': {
      ball: { span: 0.85, ease: 'inOut' },
      flag: { delay: 0.7, span: 0.3, ease: 'out', wiggle: 3 },
    },
    'putted>idle': {
      ball: { span: 0.8, ease: 'inOut' },
    },
  },
}));

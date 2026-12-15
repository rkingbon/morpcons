/** @mc-source  Arrow to Dot: idle → arrived — the arrow drops onto the dot, which sends out a flat ripple as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
const ellipse = (cx, cy, rx, ry) =>
  `M ${f(cx - rx)} ${f(cy)} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx + rx)} ${f(cy)} A ${f(rx)} ${f(ry)} 0 0 1 ${f(cx - rx)} ${f(cy)}`;

export default registerMorpCon(defineMorpCon({
  name: 'arrow-dot',
  title: 'Arrow to Dot',
  category: 'pointers',
  tier: 'paid',
  tags: ['arrive', 'destination', 'land', 'arrow to dot', 'target', 'end'],
  states: ['idle', 'arrived'],
  duration: 600,
  revert: { arrived: 1800 },
  parts: {
    shaft: { d: line(12, 3, 12, 12), arrived: { d: line(12, 7, 12, 15.5) } },
    head: { d: poly([8, 8], [12, 12], [16, 8]), arrived: { d: poly([8, 11.5], [12, 15.5], [16, 11.5]) } },
    dot: { d: circle(12, 19, 1), fill: 1, origin: [12, 19], arrived: { d: circle(12, 19, 1.4) } },
    ripple: { d: ellipse(12, 19, 3.5, 1.2), opacity: 0, arrived: { d: ellipse(12, 19, 9.5, 2.8) } },
  },
  transitions: {
    'idle>arrived': {
      shaft: { span: 0.45, ease: 'in' },
      head: { span: 0.45, ease: 'in' },
      dot: { delay: 0.4, span: 0.4, pop: 0.3 },
      ripple: { delay: 0.42, span: 0.58, ease: 'out', flash: 0.55 },
    },
    'arrived>idle': { shaft: { ease: 'outBack' }, head: { ease: 'outBack' } },
  },
}));

/** @mc-source  Mortar and Pestle: idle ↔ grinding — the pestle rocks in the bowl and grains pop up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const grain = (x, y) => ({ d: circle(x, y, 0.3), origin: [x, y], fill: 1, scale: 0, opacity: 0, grinding: { scale: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'mortar-pestle',
  title: 'Mortar and Pestle',
  category: 'lab',
  tier: 'paid',
  tags: ['mortar', 'pestle', 'grind', 'pharmacy', 'herbs'],
  states: ['idle', 'grinding'],
  duration: 520,
  parts: {
    bowl: { d: 'M 3.5 11 L 20.5 11 C 20.5 17 17 21 12 21 C 7 21 3.5 17 3.5 11 Z' },
    pestle: { d: line(16.5, 3, 12, 10), origin: [12, 11] },
    g1: grain(8.5, 15),
    g2: grain(15.5, 15),
    g3: grain(12, 17.5),
  },
  loops: {
    grinding: (t) => ({ pestle: { rotate: -14 * Math.sin(t / 150) } }),
  },
  transitions: {
    'idle>grinding': {
      g1: { delay: 0.2, span: 0.6, ease: 'outBack' },
      g2: { delay: 0.35, span: 0.6, ease: 'outBack' },
      g3: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'grinding>idle': { g1: { span: 0.5 }, g2: { span: 0.5 }, g3: { span: 0.5 } },
  },
}));

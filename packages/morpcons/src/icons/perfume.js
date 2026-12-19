/** @mc-source  Perfume: idle ↔ spraying — the nozzle presses down and a puff of mist dots bursts out to the side. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const N = [16.5, 5.5];
const mist = (x, y) => ({ d: circle(x, y, 0.2), fill: 1, origin: N, opacity: 0, scale: 0.2, spraying: { opacity: 1, scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'perfume',
  title: 'Perfume',
  category: 'retail',
  tier: 'paid',
  tags: ['perfume', 'fragrance', 'beauty', 'cosmetics', 'scent'],
  states: ['idle', 'spraying'],
  duration: 680,
  parts: {
    bottle: { d: rect(3, 11, 14, 10, 2.5) },
    neck: { d: 'M 8 11 L 8 8.5 L 12 8.5 L 12 11' },
    nozzle: { d: rect(7.5, 3.5, 5, 3, 1), spraying: { y: 1.2 } },
    m1: mist(16, 4.5),
    m2: mist(19, 3),
    m3: mist(19.5, 6.5),
    m4: mist(21.5, 4.6),
  },
  transitions: {
    'idle>spraying': {
      nozzle: { span: 0.3, ease: 'in' },
      m1: { delay: 0.25, span: 0.5, ease: 'out' }, m2: { delay: 0.32, span: 0.55, ease: 'out' },
      m3: { delay: 0.36, span: 0.55, ease: 'out' }, m4: { delay: 0.42, span: 0.55, ease: 'out' },
    },
    'spraying>idle': { nozzle: { span: 0.5, ease: 'outBack' }, m1: { span: 0.4 }, m2: { span: 0.4 }, m3: { span: 0.4 }, m4: { span: 0.4 } },
  },
}));

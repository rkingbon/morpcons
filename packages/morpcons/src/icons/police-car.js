/** @mc-source  Police Car: idle ↔ siren — the roof beacon lights and flash rays alternate left and right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const o = 4, g = 18;
const body =
  `M ${o + 14.5} ${g} L ${o + 15} ${g} C ${o + 15.6} ${g} ${o + 16} ${g - 0.4} ${o + 16} ${g - 1} L ${o + 16} ${g - 3.7} ` +
  `C ${o + 16} ${g - 4.6} ${o + 15.4} ${g - 5.3} ${o + 14.6} ${g - 5.5} L ${o + 12.2} ${g - 6.2} L ${o + 10} ${g - 9} ` +
  `C ${o + 9.6} ${g - 9.6} ${o + 9} ${g - 10} ${o + 8.2} ${g - 10} L ${o + 4} ${g - 10} C ${o + 3.3} ${g - 10} ${o + 2.8} ${g - 9.6} ${o + 2.5} ${g - 9} ` +
  `L ${o + 1.2} ${g - 6.2} C ${o + 0.5} ${g - 5.7} ${o} ${g - 4.8} ${o} ${g - 3.8} L ${o} ${g - 1} C ${o} ${g - 0.4} ${o + 0.4} ${g} ${o + 1} ${g} L ${o + 2} ${g}`;
const beacon = 'M 10 8 L 10 6.5 A 2 2 0 0 1 14 6.5 L 14 8';

export default registerMorpCon(defineMorpCon({
  name: 'police-car',
  title: 'Police Car',
  category: 'vehicles',
  tier: 'paid',
  tags: ['police', 'car', 'patrol', 'siren', 'emergency', 'cop'],
  states: ['idle', 'siren'],
  duration: 500,
  parts: {
    body: { d: body },
    sill: { d: line(o + 6, g, o + 10.5, g) },
    rear: { d: circle(o + 4, g, 2) },
    front: { d: circle(o + 12.5, g, 2) },
    beacon: { d: beacon, origin: [12, 8], siren: { fill: 1 } },
    l1: { d: line(7.5, 5, 7.5, 5), opacity: 0, siren: { d: line(5, 3.5, 7, 5), opacity: 1 } },
    l2: { d: line(7, 7.5, 7, 7.5), opacity: 0, siren: { d: line(4, 7.5, 6.5, 7.5), opacity: 1 } },
    r1: { d: line(16.5, 5, 16.5, 5), opacity: 0, siren: { d: line(19, 3.5, 17, 5), opacity: 1 } },
    r2: { d: line(17, 7.5, 17, 7.5), opacity: 0, siren: { d: line(20, 7.5, 17.5, 7.5), opacity: 1 } },
  },
  loops: {
    siren: (t) => {
      const on = Math.sin(t / 160) > 0 ? 1 : 0.15;
      return { l1: { opacity: on }, l2: { opacity: on }, r1: { opacity: 1.15 - on }, r2: { opacity: 1.15 - on } };
    },
  },
  transitions: {
    'idle>siren': {
      beacon: { span: 0.45, pop: 0.25, ease: 'out' },
      l1: { delay: 0.3, span: 0.5, ease: 'out' }, l2: { delay: 0.4, span: 0.5, ease: 'out' },
      r1: { delay: 0.3, span: 0.5, ease: 'out' }, r2: { delay: 0.4, span: 0.5, ease: 'out' },
    },
    'siren>idle': { l1: { span: 0.4 }, l2: { span: 0.4 }, r1: { span: 0.4 }, r2: { span: 0.4 }, beacon: { delay: 0.3, span: 0.7 } },
  },
}));

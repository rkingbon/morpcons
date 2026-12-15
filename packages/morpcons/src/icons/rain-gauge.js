/** @mc-source  Rain Gauge: empty ↔ full — water rises up the tube past the tick marks while drops keep falling into the funnel. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const drop = (y) => `M 12 ${y} C 12 ${y} 11.1 ${y + 1.3} 11.1 ${y + 1.8} A 0.9 0.9 0 0 0 12.9 ${y + 1.8} C 12.9 ${y + 1.3} 12 ${y} 12 ${y} Z`;
const water = (top) => rect(11.3, top, 1.4, 19.5 - top, 0.3);

export default registerMorpCon(defineMorpCon({
  name: 'rain-gauge',
  title: 'Rain Gauge',
  category: 'sky',
  tier: 'paid',
  tags: ['rain', 'gauge', 'rainfall', 'measure', 'precipitation'],
  states: ['empty', 'full'],
  duration: 700,
  parts: {
    funnelL: { d: line(5.5, 3.5, 9, 8) },
    funnelR: { d: line(18.5, 3.5, 15, 8) },
    tube: { d: rect(9, 8, 6, 13.5, 1.6) },
    t1: { d: line(15, 11.5, 17.5, 11.5) },
    t2: { d: line(15, 14.5, 17, 14.5) },
    t3: { d: line(15, 17.5, 17.5, 17.5) },
    water: { d: water(19.3), fill: 1, opacity: 0, full: { d: water(11.5), opacity: 1 } },
    drop: { d: drop(2.5), fill: 1, opacity: 0, full: { opacity: 1 } },
  },
  transitions: {
    'empty>full': { drop: { span: 0.3 }, water: { delay: 0.1, span: 0.9, ease: 'out' } },
    'full>empty': { drop: { span: 0.3 }, water: { span: 0.8 } },
  },
  loops: {
    full: (t) => {
      const q = (t / 900) % 1;
      return { drop: { y: q * 4.5, opacity: q > 0.7 ? 1 - (q - 0.7) / 0.3 : 1 } };
    },
  },
}));

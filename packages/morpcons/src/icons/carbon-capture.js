/** @mc-source  Carbon Capture: idle ↔ capturing — CO2 bubbles drift down into the box's intake and the fill bar inside rises. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, rect } from '../shapes.js';

const B = [[6, 4.2], [12, 3.2], [18, 4.2]];
const bubbles = {};
B.forEach(([x, y], i) => { bubbles[`c${i}`] = { d: circle(x, y, 1.7), origin: [x, y] }; });

export default registerMorpCon(defineMorpCon({
  name: 'carbon-capture',
  title: 'Carbon Capture',
  category: 'ecology',
  tier: 'paid',
  tags: ['carbon', 'capture', 'co2', 'removal', 'climate'],
  states: ['idle', 'capturing'],
  duration: 620,
  parts: {
    box: { d: 'M 9.5 10 L 5 10 Q 3 10 3 12 L 3 19 Q 3 21 5 21 L 19 21 Q 21 21 21 19 L 21 12 Q 21 10 19 10 L 14.5 10' },
    vent: { d: 'M 9.5 10 L 10.5 7.5 L 13.5 7.5 L 14.5 10' },
    level: { d: rect(7, 17, 10, 0.6, 0.3), fill: 1, capturing: { d: rect(7, 14, 10, 3.6, 0.6) } },
    ...bubbles,
  },
  timing: { level: { delay: 0.2, span: 0.8, ease: 'out' } },
  loops: {
    capturing: (t) => {
      const o = {};
      B.forEach(([x, y], i) => {
        const u = ((t / 1400) + i / 3) % 1;
        o[`c${i}`] = { x: (12 - x) * u, y: (8 - y) * u, scale: 1 - 0.5 * u, opacity: u < 0.15 ? u / 0.15 : 1 - Math.max(0, (u - 0.75) / 0.25) };
      });
      return o;
    },
  },
}));

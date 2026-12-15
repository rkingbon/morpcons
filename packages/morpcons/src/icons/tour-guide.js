/** @mc-source  Tour Guide: idle ↔ leading — the flag on its pole waves and the group of followers steps along behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const XS = [12.5, 18];
const person = (x) => ({
  [`h${x}`]: { d: circle(x, 14.8, 1.4), leading: { x: -0.6 } },
  [`s${x}`]: { d: `M ${x - 2.3} 21 C ${x - 2.3} 17.8 ${x + 2.3} 17.8 ${x + 2.3} 21`, leading: { x: -0.6 } },
});

export default registerMorpCon(defineMorpCon({
  name: 'tour-guide',
  title: 'Tour Guide',
  category: 'trips',
  tier: 'paid',
  tags: ['tour', 'guide', 'group', 'excursion', 'flag'],
  states: ['idle', 'leading'],
  duration: 560,
  parts: {
    pole: { d: line(6, 3, 6, 21) },
    flag: {
      d: 'M 6 3.5 C 9 2.5 11 5 15 4 L 15 10 C 11 11 9 8.5 6 9.5',
      origin: [6, 6.5],
      leading: { d: 'M 6 3.5 C 9 5 11 2.5 15 4 L 15 10 C 11 8.5 9 11 6 9.5' },
    },
    ...Object.assign({}, ...XS.map(person)),
  },
  loops: {
    leading: (t) => {
      const out = { flag: { rotate: 3 * Math.sin(t / 200) } };
      XS.forEach((x, i) => {
        const y = -0.6 * Math.abs(Math.sin(t / 180 - i * 1.1));
        out[`h${x}`] = { y };
        out[`s${x}`] = { y };
      });
      return out;
    },
  },
  transitions: {
    'idle>leading': {
      flag: { span: 0.6, ease: 'out' },
      "h12.5": { delay: 0.2, span: 0.5, hop: 1 }, "s12.5": { delay: 0.2, span: 0.5, hop: 1 },
      h18: { delay: 0.4, span: 0.5, hop: 1 }, s18: { delay: 0.4, span: 0.5, hop: 1 },
    },
    'leading>idle': { flag: { span: 0.7, ease: 'out' } },
  },
}));

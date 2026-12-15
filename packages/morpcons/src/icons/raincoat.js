/** @mc-source  Raincoat: dry ↔ wet — the hood lifts up into a peak while drops bead on the shoulders and roll off down the sleeves. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

const coat = polygon([9, 6.5], [4.8, 8.5], [2.8, 18], [5.6, 18.6], [6.8, 13], [6.8, 21], [17.2, 21], [17.2, 13], [18.4, 18.6], [21.2, 18], [19.2, 8.5], [15, 6.5]);
const hood = (c) => `M 9 6.5 C 8.6 ${c} 15.4 ${c} 15 6.5`;
const drop = (x) => `M ${x} 5.6 C ${x} 5.6 ${x - 0.9} 6.9 ${x - 0.9} 7.4 A 0.9 0.9 0 0 0 ${x + 0.9} 7.4 C ${x + 0.9} 6.9 ${x} 5.6 ${x} 5.6 Z`;
const wet = { opacity: 0, wet: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'raincoat',
  title: 'Raincoat',
  category: 'sky',
  tier: 'paid',
  tags: ['raincoat', 'jacket', 'rain', 'wet', 'wear'],
  states: ['dry', 'wet'],
  duration: 650,
  parts: {
    coat: { d: coat },
    hood: { d: hood(5.2), wet: { d: hood(1.6) } },
    seam: { d: line(12, 9, 12, 21) },
    b1: { d: circle(13.8, 12, 0.3), fill: 1 },
    b2: { d: circle(13.8, 16, 0.3), fill: 1 },
    dL: { d: drop(5), fill: 1, ...wet },
    dR: { d: drop(19), fill: 1, ...wet },
  },
  timing: { hood: { span: 0.7, ease: 'outBack' } },
  transitions: {
    'dry>wet': { dL: { delay: 0.4, span: 0.6, ease: 'out' }, dR: { delay: 0.5, span: 0.5, ease: 'out' } },
    'wet>dry': { dL: { span: 0.3 }, dR: { span: 0.3 } },
  },
  loops: {
    wet: (t) => {
      // drops slide down the outside of the sleeves and fade, then bead again
      const roll = (ph, dir) => {
        const q = (t / 1300 + ph) % 1;
        return { x: dir * q * 2.4, y: q * 9, opacity: q < 0.15 ? q / 0.15 : q > 0.75 ? 1 - (q - 0.75) / 0.25 : 1 };
      };
      return { dL: roll(0, -1), dR: roll(0.5, 1) };
    },
  },
}));

/** @mc-source  Promote: idle ↔ boosted — the two chevrons in the circle shoot upward and leave a short speed trail beneath them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const chev = (y) => poly([8, y + 4], [12, y], [16, y + 4]);

export default registerMorpCon(defineMorpCon({
  name: 'promote',
  title: 'Promote',
  category: 'community',
  tier: 'paid',
  tags: ['boost', 'promote', 'amplify', 'sponsored', 'reach', 'growth'],
  states: ['idle', 'boosted'],
  duration: 700,
  parts: {
    ring: { d: circle(12, 12, 9.5) },
    top: { d: chev(8), boosted: { d: chev(5) } },
    low: { d: chev(12.5), boosted: { d: chev(9.5) } },
    trail: {
      d: 'M 10 15.5 L 10 15.5 M 14 15.5 L 14 15.5',
      opacity: 0,
      boosted: { d: 'M 10 16 L 10 18.5 M 14 16 L 14 18.5', opacity: 1 },
    },
  },
  timing: {
    top: { span: 0.5, ease: 'outBack' },
    low: { delay: 0.1, span: 0.5, ease: 'outBack' },
    trail: { delay: 0.3, span: 0.5, ease: 'out' },
  },
  transitions: { 'boosted>idle': { trail: { delay: 0, span: 0.35 }, top: { delay: 0.2, span: 0.6 }, low: { delay: 0.25, span: 0.6 } } },
}));

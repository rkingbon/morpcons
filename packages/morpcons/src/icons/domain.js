/** @mc-source  Domain: unclaimed ↔ claimed — the dashed address bar closes up solid and a flag pops up at its end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, polygon } from '../shapes.js';

// address bar: a pill from x 2 to 22, y 12 to 19, built from dashes that close up when claimed
const cy = 15.5, r = 3.5, L = 5.5, R = 18.5;
const seg = (y, a, b, ga, gb) => ({ d: line(ga, y, gb, y), claimed: { d: line(a, y, b, y) } });
const cap = (cx, a0, a1, g0, g1) => ({ d: arc(cx, cy, r, g0, g1), claimed: { d: arc(cx, cy, r, a0, a1) } });
const mid = (L + R) / 2;

export default registerMorpCon(defineMorpCon({
  name: 'domain',
  title: 'Domain',
  category: 'networks',
  tier: 'paid',
  tags: ['domain', 'url', 'website', 'address', 'www', 'register'],
  states: ['unclaimed', 'claimed'],
  duration: 600,
  parts: {
    capL: cap(L, 90, 270, 120, 240),
    capR: cap(R, 270, 450, 300, 420),
    topA: seg(cy - r, L, mid, L + 2.5, mid - 2),
    topB: seg(cy - r, mid, R, mid + 2, R - 2.5),
    botA: seg(cy + r, L, mid, L + 2.5, mid - 2),
    botB: seg(cy + r, mid, R, mid + 2, R - 2.5),
    text: { d: line(6.5, cy, 11.5, cy) },
    pole: { d: line(17, cy - r, 17, 3), draw: 0, claimed: { draw: 1 } },
    flag: { d: polygon([17, 3], [22, 4.75], [17, 6.5]), origin: [17, 6.5], opacity: 0, scale: 0.3, claimed: { opacity: 1, scale: 1, fill: 1 } },
  },
  transitions: {
    'unclaimed>claimed': {
      pole: { delay: 0.35, span: 0.35, ease: 'out' },
      flag: { delay: 0.65, span: 0.35, ease: 'out', pop: 0.3 },
    },
    'claimed>unclaimed': {
      flag: { span: 0.3 }, pole: { delay: 0.2, span: 0.35 },
      capL: { delay: 0.4, span: 0.6 }, capR: { delay: 0.4, span: 0.6 },
      topA: { delay: 0.4, span: 0.6 }, topB: { delay: 0.4, span: 0.6 }, botA: { delay: 0.4, span: 0.6 }, botB: { delay: 0.4, span: 0.6 },
    },
  },
}));

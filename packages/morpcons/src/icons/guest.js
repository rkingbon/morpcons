/** @mc-source  Guest: guest ↔ member — the dashed person outline closes its gaps into solid strokes and a star badge pops on the chest. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, poly, polygon, polar } from '../shapes.js';

/* Shoulders as one walkable path: point at distance s along it. */
const SEG = [
  { len: 2, at: (u) => [5, 21 - 2 * u] },
  { len: Math.PI * 2, at: (u) => polar(9, 19, 4, 180 + 90 * u) },
  { len: 6, at: (u) => [9 + 6 * u, 15] },
  { len: Math.PI * 2, at: (u) => polar(15, 19, 4, 270 + 90 * u) },
  { len: 2, at: (u) => [19, 19 + 2 * u] },
];
const LEN = SEG.reduce((a, s) => a + s.len, 0);
function at(s) {
  for (const seg of SEG) {
    if (s <= seg.len + 1e-9) return seg.at(Math.max(0, s) / seg.len);
    s -= seg.len;
  }
  return SEG[SEG.length - 1].at(1);
}
const piece = (s0, s1, n = 6) => poly(...Array.from({ length: n }, (_, i) => at(s0 + ((s1 - s0) * i) / (n - 1))));

const N = 4;
const GAP = 4;
const DASH = (LEN - GAP * (N - 1)) / N;

const parts = {};
for (let i = 0; i < N; i++) {
  // body dashes: spaced out ↔ end to end
  parts[`b${i}`] = { d: piece(i * (DASH + GAP), i * (DASH + GAP) + DASH), member: { d: piece((i * LEN) / N, ((i + 1) * LEN) / N) } };
  // head dashes: 40° arcs ↔ 90° quarters
  const c = 45 + i * 90;
  parts[`h${i}`] = { d: arc(12, 7, 4, c - 20, c + 20), member: { d: arc(12, 7, 4, c - 45, c + 45) } };
}

const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(14.5, 18.6, i % 2 ? 1.05 : 2.3, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'guest',
  title: 'Guest',
  category: 'identity',
  tier: 'paid',
  tags: ['guest', 'anonymous', 'visitor', 'member', 'checkout', 'login'],
  states: ['guest', 'member'],
  duration: 560,
  parts: {
    ...parts,
    badge: { d: star, fill: 1, origin: [14.5, 18.6], scale: 0, opacity: 0, member: { scale: 1, opacity: 1, rotate: 0 }, rotate: -72 },
  },
  timing: Object.fromEntries(Array.from({ length: N }, (_, i) => [[`b${i}`, { span: 0.6, ease: 'out' }], [`h${i}`, { span: 0.6, ease: 'out' }]]).flat()),
  transitions: {
    'guest>member': { badge: { delay: 0.45, span: 0.55, ease: 'outBack', pop: 0.2 } },
    'member>guest': { badge: { span: 0.35, ease: 'in' }, ...Object.fromEntries(Array.from({ length: N }, (_, i) => [[`b${i}`, { delay: 0.25, span: 0.75 }], [`h${i}`, { delay: 0.25, span: 0.75 }]]).flat()) },
  },
}));

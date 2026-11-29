/** @mc-source  Globe: idle ↔ translating — the globe tucks into the top-left corner and a pair of swap arrows draws in beside it, turning while it works. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, line } from '../shapes.js';

const meridian = (cx, cy, r, rx) =>
  `M ${cx} ${cy - r} A ${rx} ${r} 0 0 0 ${cx} ${cy + r} A ${rx} ${r} 0 0 0 ${cx} ${cy - r}`;

// translating: small globe top-left, circular swap arrows bottom-right
const G = [8, 8, 5];
const S = [17, 17];
const SR = 4;
const swap = { origin: S, draw: 0, translating: { draw: 1 } };
const head = { origin: S, opacity: 0, translating: { opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'globe',
  title: 'Globe',
  category: 'communication',
  tier: 'paid',
  tags: ['globe', 'language', 'translate', 'translating', 'world', 'internet', 'international', 'locale'],
  states: ['idle', 'translating'],
  duration: 600,
  parts: {
    earth: { d: circle(12, 12, 9), translating: { d: circle(G[0], G[1], G[2]) } },
    meridian: { d: meridian(12, 12, 9, 4.2), translating: { d: meridian(G[0], G[1], G[2], 2.3) } },
    equator: { d: line(3, 12, 21, 12), translating: { d: line(G[0] - G[2], G[1], G[0] + G[2], G[1]) } },
    arcA: { d: arc(S[0], S[1], SR, 195, 335), ...swap },
    headA: { d: arcHead(S[0], S[1], SR, 335, 2.3), ...head },
    arcB: { d: arc(S[0], S[1], SR, 15, 155), ...swap },
    headB: { d: arcHead(S[0], S[1], SR, 155, 2.3), ...head },
  },
  timing: {
    earth: { ease: 'outBack', span: 0.7 },
    meridian: { ease: 'outBack', span: 0.7 },
    equator: { ease: 'outBack', span: 0.7 },
  },
  transitions: {
    'idle>translating': {
      arcA: { delay: 0.35, span: 0.65, ease: 'out' },
      arcB: { delay: 0.35, span: 0.65, ease: 'out' },
      headA: { delay: 0.75, span: 0.25, ease: 'out' },
      headB: { delay: 0.75, span: 0.25, ease: 'out' },
    },
    'translating>idle': {
      arcA: { span: 0.4 },
      arcB: { span: 0.4 },
      headA: { span: 0.2 },
      headB: { span: 0.2 },
      earth: { delay: 0.2, span: 0.8 },
      meridian: { delay: 0.2, span: 0.8 },
      equator: { delay: 0.2, span: 0.8 },
    },
  },
  loops: {
    translating: (t) => {
      const r = t * 0.25;
      return { arcA: { rotate: r }, arcB: { rotate: r }, headA: { rotate: r }, headB: { rotate: r } };
    },
  },
}));

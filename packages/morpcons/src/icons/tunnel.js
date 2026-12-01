/** @mc-source  Tunnel: idle ↔ lit — the lamp strips along the inside of the arch light up in sequence. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

const C = [12, 13.5];
const SEGS = [[-165, -125], [-110, -70], [-55, -15]];
const lamps = {};
const on = {};
const off = {};
SEGS.forEach(([a0, a1], i) => {
  lamps[`l${i}`] = { d: arc(C[0], C[1], 3, a0, a1), origin: C, opacity: 0.3, lit: { opacity: 1 } };
  on[`l${i}`] = { delay: 0.1 + i * 0.2, span: 0.35, ease: 'out', pop: 0.15 };
  off[`l${i}`] = { delay: (2 - i) * 0.15, span: 0.5 };
});

export default registerMorpCon(defineMorpCon({
  name: 'tunnel',
  title: 'Tunnel',
  category: 'architecture',
  tier: 'paid',
  tags: ['tunnel', 'underpass', 'passage', 'road', 'mountain'],
  states: ['idle', 'lit'],
  duration: 620,
  parts: {
    portal: { d: 'M 2.5 21 L 2.5 12.5 A 9.5 9.5 0 0 1 21.5 12.5 L 21.5 21' },
    bore: { d: 'M 6.5 21 L 6.5 13.5 A 5.5 5.5 0 0 1 17.5 13.5 L 17.5 21' },
    road: { d: line(12, 18, 12, 21) },
    ...lamps,
  },
  transitions: { 'idle>lit': on, 'lit>idle': off },
}));

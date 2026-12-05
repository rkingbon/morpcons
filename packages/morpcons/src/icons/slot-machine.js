/** @mc-source  Slot Machine: idle → spinning → jackpot — the lever pulls down, the reels blur into streaks, then land on three sevens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const seven = (x) => poly([x - 1.1, 10], [x + 1.1, 10], [x - 0.4, 14.2]);
const blur = (x) => poly([x, 9.6], [x, 12], [x, 14.4]);
const bar = (x) => poly([x - 1.1, 12], [x, 12], [x + 1.1, 12]);
const cup = (x) => poly([x - 1.1, 10.6], [x, 13.6], [x + 1.1, 10.6]);
const X = [5.9, 9.75, 13.6];
const reel = (x, idle) => ({ d: idle(x), spinning: { d: blur(x), opacity: 0.55 }, jackpot: { d: seven(x) } });

export default registerMorpCon(defineMorpCon({
  name: 'slot-machine',
  title: 'Slot Machine',
  category: 'games',
  tier: 'paid',
  tags: ['slot', 'machine', 'casino', 'jackpot', 'spin'],
  states: ['idle', 'spinning', 'jackpot'],
  revert: { jackpot: 1800 },
  duration: 520,
  parts: {
    body: { d: rect(2, 5, 15.5, 14, 2.5) },
    stand: { d: poly([4, 19], [4, 21], [15.5, 21], [15.5, 19]) },
    lever: { d: poly([17.5, 13], [20, 13], [20, 6]), spinning: { d: poly([17.5, 13], [20, 13], [20, 16]) }, jackpot: { d: poly([17.5, 13], [20, 13], [20, 6]) } },
    knob: { d: circle(20, 4.8, 1), fill: 1, spinning: { d: circle(20, 17.2, 1) }, jackpot: { d: circle(20, 4.8, 1) } },
    r1: reel(X[0], seven),
    r2: reel(X[1], bar),
    r3: reel(X[2], cup),
  },
  transitions: {
    'idle>spinning': {
      lever: { span: 0.45, ease: 'in' }, knob: { span: 0.45, ease: 'in' },
      r1: { delay: 0.3, span: 0.4 }, r2: { delay: 0.35, span: 0.4 }, r3: { delay: 0.4, span: 0.4 },
    },
    'spinning>jackpot': {
      lever: { span: 0.5, ease: 'outBack' }, knob: { span: 0.5, ease: 'outBack' },
      r1: { span: 0.4, ease: 'outBack', hop: 1 }, r2: { delay: 0.25, span: 0.4, ease: 'outBack', hop: 1 }, r3: { delay: 0.5, span: 0.4, ease: 'outBack', hop: 1 },
      body: { delay: 0.85, span: 0.15, pop: 0.04 },
    },
  },
  loops: {
    spinning: (t) => {
      const o = (k) => ({ y: ((t / 6 + k * 1.7) % 4) - 2, opacity: 1 });
      return { r1: o(0), r2: o(1), r3: o(2) };
    },
  },
}));

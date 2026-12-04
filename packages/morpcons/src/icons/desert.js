/** @mc-source  Desert: still ↔ windy — the dune crests creep downwind and streaks of sand blow off them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Back dune and front dune; `s` shifts each crest downwind.
const back = (s) => blob([[2, 16], [7 + s, 11.5], [13, 14.6]], { closed: false });
const front = (s) => blob([[7, 20.5], [14.5 + s, 14.5], [22, 18]], { closed: false });
// Sand streaks leaving the crests.
const streaks = [[9, 9.5, 3.5], [16.5, 12, 3.5]];

export default registerMorpCon(defineMorpCon({
  name: 'desert',
  title: 'Desert',
  category: 'outdoors',
  tier: 'paid',
  tags: ['desert', 'dunes', 'sand', 'arid', 'sahara'],
  states: ['still', 'windy'],
  duration: 600,
  parts: {
    sun: { d: circle(18, 6, 2.5) },
    back: { d: back(0), windy: { d: back(1) } },
    front: { d: front(0), windy: { d: front(1) } },
    ...Object.fromEntries(streaks.map(([x, y, w], i) => [`s${i}`, {
      d: line(x - 1, y, x - 1, y), opacity: 0, windy: { d: line(x, y, x + w, y), opacity: 1 },
    }])),
  },
  loops: {
    windy: (t) => {
      const out = {};
      streaks.forEach((_, i) => {
        const p = ((t / 1400) + i * 0.5) % 1;
        out[`s${i}`] = { x: p * 3 - 1.5, opacity: Math.sin(p * Math.PI) * 0.8 + 0.2 };
      });
      return out;
    },
  },
  transitions: {
    'still>windy': {
      back: { span: 0.7, ease: 'inOut' },
      front: { span: 0.7, ease: 'inOut' },
      s0: { delay: 0.25, span: 0.6, ease: 'out' },
      s1: { delay: 0.35, span: 0.6, ease: 'out' },
    },
    'windy>still': {
      s0: { span: 0.4 }, s1: { span: 0.4 },
      back: { delay: 0.2, span: 0.8 },
      front: { delay: 0.2, span: 0.8 },
    },
  },
}));

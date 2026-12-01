/** @mc-source  Whale: surfaced ↔ spouting — a water spout shoots up from the blowhole and splits into two falling arcs with drops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Whale facing right: big round head, body tapering to a raised tail with two flukes on the left.
const body = blob([
  [12.4, 11.2], [17.4, 11.8], [21, 15.2], [19.6, 19.4], [14, 20.6], [8.6, 19.6], [5.8, 17],
  [4.6, 14, 0], [2.4, 12.4, 0], [4.4, 12.2], [5.4, 10.2, 0], [6.4, 12.6], [8.6, 12.4],
]);
const HOLE = [13, 10];
const spoutL = blob([[13, 6.2], [11.2, 4.4], [9, 4.6], [8, 6.6]], { closed: false });
const spoutR = blob([[13, 6.2], [14.8, 4.4], [17, 4.6], [18, 6.6]], { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'whale',
  title: 'Whale',
  category: 'creatures',
  tier: 'paid',
  tags: ['whale', 'ocean', 'sea', 'marine', 'mammal'],
  states: ['surfaced', 'spouting'],
  duration: 640,
  parts: {
    body: { d: body, origin: [12, 20.6] },
    eye: { d: circle(17, 15.2, 0.6), fill: 1 },
    stem: { d: line(...HOLE, 13, 6.2), draw: 0, spouting: { draw: 1 } },
    spoutL: { d: spoutL, draw: 0, spouting: { draw: 1 } },
    spoutR: { d: spoutR, draw: 0, spouting: { draw: 1 } },
    dropL: { d: circle(8, 9.2, 0.5), fill: 1, origin: [8, 9.2], scale: 0, spouting: { scale: 1 } },
    dropR: { d: circle(18, 9.2, 0.5), fill: 1, origin: [18, 9.2], scale: 0, spouting: { scale: 1 } },
  },
  transitions: {
    'surfaced>spouting': {
      body: { span: 0.4, pop: -0.04 },
      stem: { span: 0.35, ease: 'out' },
      spoutL: { delay: 0.3, span: 0.45, ease: 'out' },
      spoutR: { delay: 0.3, span: 0.45, ease: 'out' },
      dropL: { delay: 0.7, span: 0.3, ease: 'outBack' },
      dropR: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
    'spouting>surfaced': {
      dropL: { span: 0.3 },
      dropR: { span: 0.3 },
      spoutL: { delay: 0.15, span: 0.45 },
      spoutR: { delay: 0.15, span: 0.45 },
      stem: { delay: 0.5, span: 0.5 },
    },
  },
  loops: {
    spouting: (t) => {
      const p = (t / 900) % 1;
      const drop = { y: p * 2.4, opacity: 1 - p };
      return { dropL: drop, dropR: drop };
    },
  },
}));

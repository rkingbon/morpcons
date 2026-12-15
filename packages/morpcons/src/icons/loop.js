/** @mc-source  Loop: idle → looping — the loop-de-loop rolls along the line and the arrow shoots out to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly } from '../shapes.js';

// one stroke: in along the baseline, up and around a loop, back across itself, out to the right
const path = (cx, tail, end) =>
  blob(
    [
      [tail, 16.5, 0],
      [cx - 4.5, 16.5],
      [cx + 2.2, 15],
      [cx + 4.3, 11.2],
      [cx + 2.2, 7.4],
      [cx - 2.2, 7.4],
      [cx - 4.3, 11.2],
      [cx - 2.2, 15],
      [cx + 4.5, 16.5],
      [end, 16.5, 0],
    ],
    { closed: false },
  );
const tip = (x) => poly([x - 3, 13.5], [x, 16.5], [x - 3, 19.5]);

export default registerMorpCon(defineMorpCon({
  name: 'loop',
  title: 'Loop',
  category: 'pointers',
  tier: 'paid',
  tags: ['loop', 'iteration', 'repeat', 'cycle', 'go around', 'curl'],
  states: ['idle', 'looping'],
  duration: 600,
  parts: {
    path: { d: path(9.5, 3, 19.5), looping: { d: path(12.5, 5, 21) } },
    head: { d: tip(19.5), looping: { d: tip(21) } },
  },
  loops: {
    looping: (t) => {
      const s = Math.sin((t / 900) * Math.PI * 2);
      return { path: { x: s * 0.6 }, head: { x: s * 0.6 + 0.3 } };
    },
  },
  transitions: {
    'idle>looping': { path: { ease: 'outBack' }, head: { ease: 'outBack' } },
  },
}));

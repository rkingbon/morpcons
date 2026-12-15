/** @mc-source  Crutches: idle ↔ walking — the pair swings forward on the armpit pads and plants with a little bounce. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// One underarm crutch centred on x: pad, tapering frame, handgrip, single shaft to the tip.
const crutch = (x) => ({
  pad: line(x - 2.5, 3, x + 2.5, 3),
  frame: poly([x - 1.8, 3], [x - 1.2, 13], [x, 15], [x + 1.2, 13], [x + 1.8, 3]),
  grip: line(x - 1.4, 8.5, x + 1.4, 8.5),
  shaft: line(x, 15, x, 21),
});

const parts = {};
const swing = {};
const back = {};
for (const [k, x] of [['a', 7.5], ['b', 16.5]]) {
  const c = crutch(x);
  for (const [p, d] of Object.entries(c)) {
    const name = `${p}${k.toUpperCase()}`;
    parts[name] = { d, origin: [x, 12], walking: { rotate: -12 } };
    swing[name] = { ease: 'outBack', span: 0.85, delay: k === 'a' ? 0 : 0.08, hop: 0.8 };
    back[name] = { ease: 'inOut', span: 0.9, delay: k === 'a' ? 0 : 0.08 };
  }
}

export default registerMorpCon(defineMorpCon({
  name: 'crutches',
  title: 'Crutches',
  category: 'inclusive',
  tier: 'paid',
  tags: ['crutches', 'injury', 'mobility', 'walking aid', 'recovery', 'disability'],
  states: ['idle', 'walking'],
  duration: 560,
  parts,
  transitions: { 'idle>walking': swing, 'walking>idle': back },
  loops: {
    walking: (t) => {
      const r = Math.sin((t / 1000) * Math.PI * 2 * 0.9) * 3;
      return Object.fromEntries(Object.keys(parts).map((n) => [n, { rotate: r }]));
    },
  },
}));

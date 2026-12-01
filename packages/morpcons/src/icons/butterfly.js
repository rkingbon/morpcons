/** @mc-source  Butterfly: resting ↔ flying — the closed upright wings spread open flat with a springy flap; the antennae bob. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// Left wing (upper + lower lobe) as one outline; the right wing mirrors it.
const open = [
  [11, 9.4, 0], [8.2, 4.8], [4.4, 3.6], [2.8, 6.6], [4.4, 10.4], [7.6, 12.2, 0.4],
  [4.6, 14.6], [5, 18.6], [8, 19.4], [11, 15.4, 0],
];
// Resting: wings folded upright, pressed into slim shapes above the body.
const closed = open.map(([x, y, k]) => {
  const p = [11 - (11 - x) * 0.55, 10 + (y - 10) * (y < 12 ? 1.1 : 0.8)];
  return k == null ? p : [...p, k];
});
const mirror = (pts) => pts.map(([x, y, k]) => (k == null ? [24 - x, y] : [24 - x, y, k]));
const antenna = (tipL, tipR) => `${blob([[11.4, 8], [10.6, 5.6], tipL], { closed: false })} ${blob([[12.6, 8], [13.4, 5.6], tipR], { closed: false })}`;

export default registerMorpCon(defineMorpCon({
  name: 'butterfly',
  title: 'Butterfly',
  category: 'creatures',
  tier: 'free',
  tags: ['butterfly', 'insect', 'wings', 'spring', 'nature'],
  states: ['resting', 'flying'],
  duration: 640,
  parts: {
    wingL: { d: blob(closed), flying: { d: blob(open) } },
    wingR: { d: blob(mirror(closed)), flying: { d: blob(mirror(open)) } },
    body: { d: line(12, 8.6, 12, 18.4) },
    antennae: { d: antenna([10.6, 3.4], [13.4, 3.4]), origin: [12, 8], flying: { d: antenna([9.2, 3.2], [14.8, 3.2]) } },
  },
  transitions: {
    'resting>flying': {
      wingL: { span: 1, ease: 'spring' },
      wingR: { span: 1, ease: 'spring' },
      antennae: { delay: 0.2, span: 0.8, wiggle: 8 },
    },
    'flying>resting': { wingL: { span: 0.8, ease: 'inOut' }, wingR: { span: 0.8, ease: 'inOut' }, antennae: { span: 0.6 } },
  },
  loops: {
    flying: (t) => {
      const bob = { y: Math.sin(t / 300) * 0.5 };
      return { wingL: bob, wingR: bob, body: bob, antennae: bob };
    },
  },
}));

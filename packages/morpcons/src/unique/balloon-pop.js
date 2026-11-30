/** @mc-source  Balloon → Popped — the round balloon bursts into a spiky star and its string drops away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, polar, poly } from '../shapes.js';

// Burst: 8 uneven spikes (a jagged "pop" shape, not a neat star), sharp corners, 16 points.
const spikes = [8.6, 6.6, 8.2, 6.2, 8.8, 6.8, 7.6, 6.4];
const burst = Array.from({ length: 16 }, (_, i) => [...polar(12, 9.8, i % 2 ? 3.4 : spikes[i / 2], -90 + i * 22.5 + (i % 2 ? 0 : (i % 4 ? 6 : -4))), 0]);
// Balloon: an oval, a little narrower at the bottom, lined up with the burst.
const balloon = align(
  ellipsePts(12, 9.4, 6.2, 7.2, 16).map(([x, y]) => [12 + (x - 12) * (y > 10 ? 0.9 : 1), y]),
  burst,
);

export default registerMorpCon(defineMorpCon({
  name: 'balloon-pop',
  title: 'Balloon to Pop',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['balloon', 'pop', 'burst', 'party', 'birthday', 'celebration', 'surprise', 'bang'],
  states: ['balloon', 'popped'],
  duration: 600,
  parts: {
    body: { d: blob(balloon), origin: [12, 9.6], popped: { d: blob(burst) } },
    shine: { d: blob([[8.6, 9.4], [9, 6.8], [10.8, 5.2]], { closed: false }), popped: { draw: 0, opacity: 0 } },
    knot: { d: poly([10.9, 18.2], [12, 16.6], [13.1, 18.2]), popped: { y: 1.4, opacity: 0 } },
    string: {
      d: blob([[12, 18.2], [12.9, 19.6], [11.2, 20.8], [12, 21.8]], { closed: false }),
      popped: { d: blob([[12, 19.6], [13.2, 20.4], [10.9, 21.2], [12.2, 21.9]], { closed: false }), opacity: 0 },
    },
  },
  transitions: {
    'balloon>popped': {
      shine: { span: 0.2 },
      body: { delay: 0.1, span: 0.55, ease: 'out', pop: 0.25 },
      knot: { delay: 0.2, span: 0.5, ease: 'in' },
      string: { delay: 0.2, span: 0.6, ease: 'in' },
    },
    'popped>balloon': {
      body: { span: 0.7, ease: 'outBack' },
      knot: { delay: 0.45, span: 0.4 },
      string: { delay: 0.5, span: 0.5 },
      shine: { delay: 0.65, span: 0.35 },
    },
  },
}));

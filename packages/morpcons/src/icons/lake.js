/** @mc-source  Lake: calm ↔ rippling — the flat still-water strokes ripple into waves that keep rolling across the surface. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, ellipsePts } from '../shapes.js';

// Shore: an oval with a gentle wobble so it reads as a lake, not a plain ellipse.
const shore = ellipsePts(12, 12.5, 9.8, 6.8, 10).map(([x, y], i) => [x + (i % 3 === 0 ? 0.4 : 0), y + (i % 2 ? 0.35 : -0.2)]);
// A water stroke from x0 to x1 at height y; amp > 0 turns it into a wave.
const wave = (x0, x1, y, amp) => blob(Array.from({ length: 5 }, (_, i) => [x0 + ((x1 - x0) * i) / 4, y + (i % 2 ? -amp : amp) * 0.7]), { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'lake',
  title: 'Lake',
  category: 'outdoors',
  tier: 'paid',
  tags: ['lake', 'pond', 'water', 'calm', 'ripple'],
  states: ['calm', 'rippling'],
  duration: 600,
  parts: {
    shore: { d: blob(shore) },
    m1: { d: wave(6.5, 11.5, 11, 0), rippling: { d: wave(6.2, 12.2, 11, 0.9) } },
    m2: { d: wave(12.5, 17.5, 14.5, 0), rippling: { d: wave(11.8, 17.8, 14.5, 0.9) } },
  },
  loops: {
    rippling: (t) => {
      const w = Math.sin((t / 1600) * Math.PI * 2);
      return { m1: { x: w * 0.6 }, m2: { x: -w * 0.6 } };
    },
  },
  transitions: {
    'calm>rippling': {
      m1: { span: 0.7, ease: 'spring' },
      m2: { delay: 0.15, span: 0.7, ease: 'spring' },
    },
    'rippling>calm': {
      m1: { span: 0.8, ease: 'inOut' },
      m2: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
}));

/** @mc-source  Speed Dial: idle ↔ dialing — the star by the handset spins and fills while a dial pulse ripples out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

const handset =
  'M 22 16.92 L 22 19.92 A 2 2 0 0 1 19.82 21.92 A 19.79 19.79 0 0 1 11.19 18.85 A 19.5 19.5 0 0 1 5.19 12.85 A 19.79 19.79 0 0 1 2.12 4.18 A 2 2 0 0 1 4.11 2 L 7.11 2 A 2 2 0 0 1 9.11 3.72 A 12.84 12.84 0 0 0 9.81 6.53 A 2 2 0 0 1 9.36 8.64 L 8.09 9.91 A 16 16 0 0 0 14.09 15.91 L 15.36 14.64 A 2 2 0 0 1 17.47 14.19 A 12.84 12.84 0 0 0 20.28 14.89 A 2 2 0 0 1 22 16.92 Z';
const S = [17, 7];
const star = polygon(...Array.from({ length: 10 }, (_, i) => polar(S[0], S[1], i % 2 ? 2 : 4.6, -90 + i * 36)));

export default registerMorpCon(defineMorpCon({
  name: 'speed-dial',
  title: 'Speed Dial',
  category: 'messaging',
  tier: 'paid',
  tags: ['speed dial', 'favorite', 'shortcut', 'quick call', 'phone', 'contact'],
  states: ['idle', 'dialing'],
  duration: 620,
  parts: {
    handset: { d: handset, origin: [12, 12] },
    star: { d: star, origin: S, dialing: { rotate: 144, fill: 1 } },
    ripple: { d: circle(S[0], S[1], 4.5), origin: S, opacity: 0, dialing: { d: circle(S[0], S[1], 6.5) } },
  },
  transitions: {
    'idle>dialing': {
      star: { span: 0.8, ease: 'outBack', pop: 0.15 },
      ripple: { delay: 0.35, span: 0.55, flash: 0.5, ease: 'out' },
      handset: { delay: 0.3, span: 0.7, wiggle: 6 },
    },
    'dialing>idle': { star: { span: 0.6 } },
  },
  loops: { dialing: (t) => ({ star: { scale: 1 + 0.06 * Math.sin(t / 200) } }) },
}));

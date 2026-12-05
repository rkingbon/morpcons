/** @mc-source  Moon: idle ↔ starry — the crescent tips back and two small stars twinkle in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { sparkle } from '../shapes.js';

// crescent: outer arc of radius R around (cx, cy), bitten from the top right (Lucide proportions)
const f = (n) => Math.round(n * 1000) / 1000;
const moon = (cx, cy, R) =>
  `M ${f(cx)} ${f(cy - R)} A ${f(R * 2 / 3)} ${f(R * 2 / 3)} 0 0 0 ${f(cx + R)} ${f(cy)} A ${f(R)} ${f(R)} 0 1 1 ${f(cx)} ${f(cy - R)} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'moon',
  title: 'Moon',
  category: 'sky',
  tier: 'free',
  tags: ['moon', 'night', 'crescent', 'sleep', 'evening'],
  states: ['idle', 'starry'],
  duration: 600,
  parts: {
    moon: { d: moon(12, 12, 9), origin: [12, 12], starry: { d: moon(11, 13, 8.5), rotate: -12 } },
    big: { d: sparkle(17.5, 5.5, 0.4, 0.2), origin: [17.5, 5.5], opacity: 0, starry: { d: sparkle(17.5, 5.5, 2.6, 0.7), opacity: 1 } },
    small: { d: sparkle(20.5, 11, 0.3, 0.15), origin: [20.5, 11], opacity: 0, starry: { d: sparkle(20.5, 11, 1.6, 0.5), opacity: 1 } },
  },
  transitions: {
    'idle>starry': {
      moon: { span: 0.7, ease: 'inOut' },
      big: { delay: 0.35, span: 0.65, ease: 'outBack' },
      small: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'starry>idle': {
      big: { span: 0.4 }, small: { span: 0.35 },
      moon: { delay: 0.25, span: 0.75 },
    },
  },
  loops: {
    starry: (t) => ({
      big: { opacity: 0.75 + 0.25 * Math.cos(t / 260) },
      small: { opacity: 0.7 + 0.3 * Math.cos(t / 260 + 2) },
    }),
  },
}));

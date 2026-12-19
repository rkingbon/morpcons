/** @mc-source  Badge: locked ↔ earned — the dashed shield outline closes up, a star pops in and a ribbon tail drops below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon } from '../shapes.js';

const S = [[12, 2], [19.5, 4.5], [19.5, 10], [12, 16.5], [4.5, 10], [4.5, 4.5]];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const dashes = (gap) => S.map((a, i) => {
  const b = S[(i + 1) % S.length];
  return [[gap, 0.5 - gap], [0.5 + gap, 1 - gap]].map(([t0, t1]) => poly(lerp(a, b, t0), lerp(a, b, t1))).join(' ');
}).join(' ');
const star = polygon(...Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? 1.5 : 3.4;
  return [12 + k * Math.cos(a), 8.8 + k * Math.sin(a)];
}));
const RIB = poly([8.5, 13.5], [8.5, 21.5], [12, 19.5], [15.5, 21.5], [15.5, 13.5]);

export default registerMorpCon(defineMorpCon({
  name: 'badge',
  title: 'Badge',
  category: 'community',
  tier: 'free',
  tags: ['badge', 'achievement', 'earned', 'reward', 'gamification', 'profile'],
  states: ['locked', 'earned'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: polygon(...S), fill: 1 },
    shield: { d: dashes(0.17), earned: { d: dashes(0) } },
    star: { d: star, origin: [12, 8.8], fill: 1, opacity: 0, scale: 0.3, earned: { opacity: 1, scale: 1 } },
    ribbon: { d: RIB, mask: 'm', draw: 0, earned: { draw: 1 } },
  },
  transitions: {
    'locked>earned': {
      shield: { span: 0.45, ease: 'out' },
      star: { delay: 0.25, span: 0.6, ease: 'outBack' },
      ribbon: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'earned>locked': { ribbon: { span: 0.4 }, star: { span: 0.45 }, shield: { delay: 0.3, span: 0.7 } },
  },
}));

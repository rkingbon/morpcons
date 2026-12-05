/** @mc-source  Achievement: locked ↔ earned — the padlock drops out of the medal, a star pops in with a shine and the ribbon tails unfurl below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polygon, rect } from '../shapes.js';

const star = polygon(...Array.from({ length: 10 }, (_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180, k = i % 2 ? 1.4 : 3.2;
  return [12 + k * Math.cos(a), 8.8 + k * Math.sin(a)];
}));
const lockOut = { earned: { opacity: 0, y: 2 } };

export default registerMorpCon(defineMorpCon({
  name: 'achievement',
  title: 'Achievement',
  category: 'games',
  tier: 'free',
  tags: ['achievement', 'badge', 'unlock', 'reward'],
  states: ['locked', 'earned'],
  duration: 600,
  parts: {
    medal: { d: circle(12, 8.5, 6) },
    shackle: { d: 'M 10.5 8.6 L 10.5 7.4 A 1.5 1.5 0 0 1 13.5 7.4 L 13.5 8.6', ...lockOut },
    lockBody: { d: rect(9.8, 8.6, 4.4, 3.4, 0.8), ...lockOut },
    star: { d: star, origin: [12, 8.8], fill: 1, opacity: 0, scale: 0.3, earned: { opacity: 1, scale: 1 } },
    tailL: { d: poly([8.6, 13.4], [7, 21], [12, 18.6]), draw: 0, earned: { draw: 1 } },
    tailR: { d: poly([15.4, 13.4], [17, 21], [12, 18.6]), draw: 0, earned: { draw: 1 } },
    shineA: { d: line(19.6, 4.2, 21.2, 3.2), opacity: 0 },
    shineB: { d: line(4.4, 4.2, 2.8, 3.2), opacity: 0 },
  },
  transitions: {
    'locked>earned': {
      shackle: { span: 0.35 }, lockBody: { span: 0.35 },
      star: { delay: 0.25, span: 0.6, ease: 'outBack' },
      medal: { delay: 0.25, span: 0.6, pop: 0.08 },
      shineA: { delay: 0.45, span: 0.5, flash: 1 }, shineB: { delay: 0.5, span: 0.5, flash: 1 },
      tailL: { delay: 0.45, span: 0.55, ease: 'out' }, tailR: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'earned>locked': {
      tailL: { span: 0.4 }, tailR: { span: 0.4 }, star: { span: 0.4 },
      shackle: { delay: 0.4, span: 0.6, ease: 'outBack' }, lockBody: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));

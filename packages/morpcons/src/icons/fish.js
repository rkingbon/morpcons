/** @mc-source  Fish: idle ↔ swimming — the tail fin flicks back and forth and two bubbles rise from the mouth. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, ellipsePts } from '../shapes.js';

const body = blob(ellipsePts(11.8, 13.5, 7, 4.8, 10, 0).map((p, i) => (i === 0 ? [19.2, 13.2, 0.5] : p)));
const tail = blob([[5.6, 13.5, 0], [2.4, 9.8, 0.3], [3.4, 13.5, 0.6], [2.4, 17.2, 0.3]]);

export default registerMorpCon(defineMorpCon({
  name: 'fish',
  title: 'Fish',
  category: 'creatures',
  tier: 'free',
  tags: ['fish', 'aquarium', 'sea', 'swim', 'animal'],
  states: ['idle', 'swimming'],
  duration: 520,
  parts: {
    body: { d: body },
    tail: { d: tail, origin: [5.6, 13.5] },
    eye: { d: circle(16, 12.4, 0.9), fill: 1 },
    gill: { d: blob([[12.8, 9.8], [11.8, 13.5], [12.8, 17.2]], { closed: false }) },
    bubble1: { d: circle(20.4, 8.8, 1), origin: [20.4, 8.8], scale: 0, opacity: 0, swimming: { scale: 1, opacity: 1 } },
    bubble2: { d: circle(18.8, 4.6, 1.3), origin: [18.8, 4.6], scale: 0, opacity: 0, swimming: { scale: 1, opacity: 1 } },
  },
  transitions: {
    'idle>swimming': {
      tail: { span: 1, wiggle: 22 },
      bubble1: { delay: 0.25, span: 0.45, ease: 'outBack' },
      bubble2: { delay: 0.45, span: 0.55, ease: 'outBack' },
    },
    'swimming>idle': { bubble2: { span: 0.4 }, bubble1: { delay: 0.1, span: 0.4 } },
  },
  loops: {
    swimming: (t) => {
      const p1 = ((t / 1400) % 1), p2 = ((t / 1400 + 0.5) % 1);
      return {
        tail: { rotate: Math.sin(t / 160) * 12 },
        bubble1: { y: -p1 * 1.6, opacity: Math.min(1, (1 - p1) * 3) },
        bubble2: { y: -p2 * 1.2, opacity: Math.min(1, (1 - p2) * 3) },
      };
    },
  },
}));

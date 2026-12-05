/** @mc-source  Train: idle ↔ moving — the front-view train rocks gently while track sleepers scroll toward you. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'train',
  title: 'Train',
  category: 'vehicles',
  tier: 'free',
  tags: ['train', 'rail', 'railway', 'locomotive', 'commute'],
  states: ['idle', 'moving'],
  duration: 520,
  parts: {
    body: { d: rect(5, 2.5, 14, 15, 3.5), origin: [12, 17.5] },
    win: { d: rect(8, 5.5, 8, 4.5, 1), origin: [12, 17.5] },
    lampL: { d: circle(9, 14, 1), fill: 1, origin: [12, 17.5], moving: { fill: 1 } },
    lampR: { d: circle(15, 14, 1), fill: 1, origin: [12, 17.5] },
    railL: { d: line(8.5, 19, 6.5, 21.5) },
    railR: { d: line(15.5, 19, 17.5, 21.5) },
    sleeper: { d: line(9, 20.3, 15, 20.3), opacity: 0, moving: { opacity: 1 } },
  },
  loops: {
    moving: (t) => {
      const r = 1.6 * Math.sin(t / 220);
      const p = (t / 420) % 1;
      return {
        body: { rotate: r }, win: { rotate: r }, lampL: { rotate: r }, lampR: { rotate: r },
        sleeper: { y: -0.8 + p * 1.8, scale: 0.85 + p * 0.3, opacity: Math.sin(p * Math.PI) },
      };
    },
  },
  transitions: {
    'idle>moving': {
      body: { span: 0.8, wiggle: 3 }, win: { span: 0.8, wiggle: 3 }, lampL: { span: 0.8, wiggle: 3 }, lampR: { span: 0.8, wiggle: 3 },
      sleeper: { delay: 0.3, span: 0.7 },
    },
    'moving>idle': { sleeper: { span: 0.4 } },
  },
}));

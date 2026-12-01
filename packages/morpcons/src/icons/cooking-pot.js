/** @mc-source  Cooking Pot: idle ↔ boiling — the lid lifts and rattles while bubbles pop at the rim. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const lid = { origin: [19.5, 9], boiling: { y: -3.5, rotate: 7 } };
const bubble = (x, y, r) => ({ d: circle(x, y, r), scale: 0, origin: [x, y + r], boiling: { scale: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'cooking-pot',
  title: 'Cooking Pot',
  category: 'food',
  tier: 'free',
  tags: ['pot', 'cooking', 'boil', 'soup', 'stove'],
  states: ['idle', 'boiling'],
  duration: 560,
  parts: {
    pot: { d: 'M 4 12 L 4 18 A 3 3 0 0 0 7 21 L 17 21 A 3 3 0 0 0 20 18 L 20 12' },
    rim: { d: line(2, 12, 22, 12) },
    lid: { d: line(4.5, 9, 19.5, 9), ...lid },
    knob: { d: 'M 10 9 L 10 7.5 A 2 2 0 0 1 14 7.5 L 14 9', ...lid },
    b0: bubble(7.5, 9.9, 0.8),
    b1: bubble(11.5, 9.7, 1),
    b2: bubble(15.5, 10, 0.7),
  },
  loops: {
    boiling: (t) => {
      const r = Math.sin(t / 90);
      return {
        lid: { y: -Math.abs(r) * 0.6, rotate: r * 2 },
        knob: { y: -Math.abs(r) * 0.6, rotate: r * 2 },
        b0: { scale: 1 + Math.sin(t / 160) * 0.15 },
        b1: { scale: 1 + Math.sin(t / 160 + 2) * 0.15 },
        b2: { scale: 1 + Math.sin(t / 160 + 4) * 0.15 },
      };
    },
  },
  transitions: {
    'idle>boiling': {
      lid: { span: 0.6, ease: 'outBack' },
      knob: { span: 0.6, ease: 'outBack' },
      b0: { delay: 0.35, span: 0.5, ease: 'outBack' },
      b1: { delay: 0.45, span: 0.5, ease: 'outBack' },
      b2: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'boiling>idle': {
      b0: { span: 0.35 },
      b1: { span: 0.35 },
      b2: { span: 0.35 },
      lid: { delay: 0.2, span: 0.8, ease: 'spring' },
      knob: { delay: 0.2, span: 0.8, ease: 'spring' },
    },
  },
}));

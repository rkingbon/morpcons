/** @mc-source  Fine-Tune: base ↔ tuned — the dial pointer clicks across the notches from left to right and the last notch turns into a sparkle. */
import { defineMorpCon, registerMorpCon, easings } from '../core.js';
import { circle, line, polar, sparkle } from '../shapes.js';

const O = [11, 13.5];
const notch = (a) => polar(O[0], O[1], 9.3, a);
const S = notch(-30);
// eased steps: the knob clicks through the notches
const notched = (p) => {
  const n = 2, s = Math.min(n - 1, Math.floor(p * n)), f = p * n - s;
  return (s + easings.inOut(Math.min(1, f))) / n;
};
const dot = (a) => { const [x, y] = notch(a); return circle(x, y, 0.35); };

export default registerMorpCon(defineMorpCon({
  name: 'fine-tune',
  title: 'Fine-Tune',
  category: 'ai',
  tier: 'paid',
  tags: ['fine-tune', 'tune', 'adjust', 'custom model', 'dial', 'ai'],
  states: ['base', 'tuned'],
  duration: 650,
  parts: {
    knob: { d: circle(O[0], O[1], 5.5), origin: O },
    pointer: { d: line(O[0], O[1] - 0.5, O[0], O[1] - 3), origin: O, rotate: -60, tuned: { rotate: 60 } },
    n0: { d: dot(150), fill: 1 },
    n1: { d: dot(-150), fill: 1 },
    n2: { d: dot(-90), fill: 1 },
    n3: { d: dot(-30), fill: 1, origin: S, tuned: { scale: 0, opacity: 0 } },
    n4: { d: dot(30), fill: 1 },
    spark: { d: sparkle(S[0], S[1], 2.4, 0.75), origin: S, scale: 0, opacity: 0, rotate: -60, tuned: { scale: 1, opacity: 1, rotate: 0 } },
  },
  transitions: {
    'base>tuned': { pointer: { span: 0.75, ease: notched }, n3: { delay: 0.6, span: 0.25 }, spark: { delay: 0.65, span: 0.35, ease: 'outBack' } },
    'tuned>base': { spark: { span: 0.3, ease: 'in' }, n3: { delay: 0.2, span: 0.3 }, pointer: { delay: 0.25, span: 0.75, ease: notched } },
  },
}));

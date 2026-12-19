/** @mc-source  Size: small → medium → large — a shirt outline scales up step by step while a three-step size bar fills beneath. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const SHIRT = 'M 9 2.5 L 3.5 5.5 L 5 9.5 L 7 8.7 L 7 16.5 L 17 16.5 L 17 8.7 L 19 9.5 L 20.5 5.5 L 15 2.5 Q 12 5.2 9 2.5 Z';
const seg = (x1, x2, on) => ({
  d: line(x1, 20.5, x2, 20.5),
  opacity: 0.3,
  ...Object.fromEntries(on.map((s) => [s, { opacity: 1 }])),
});

export default registerMorpCon(defineMorpCon({
  name: 'size',
  title: 'Size',
  category: 'retail',
  tier: 'paid',
  tags: ['size', 'fit', 'size guide', 'small medium large', 'measurements'],
  states: ['small', 'medium', 'large'],
  duration: 600,
  parts: {
    shirt: { d: SHIRT, origin: [12, 16.5], scale: 0.6, medium: { scale: 0.8 }, large: { scale: 1 } },
    s1: seg(4, 8.5, ['small', 'medium', 'large']),
    s2: seg(10, 14, ['medium', 'large']),
    s3: seg(15.5, 20, ['large']),
  },
  timing: { shirt: { ease: 'outBack' }, s2: { delay: 0.2, span: 0.5 }, s3: { delay: 0.2, span: 0.5 } },
}));

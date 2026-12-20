/** @mc-source  Bud → Bloom — the closed tulip bud swells and opens into a five-petal flower, then its center pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, circle, ellipsePts, line, polar } from '../shapes.js';

const CX = 12, CY = 8.8;

// Bloom: five rounded petals, 4 points each (valley, shoulder, tip, shoulder).
const bloom = [];
for (let i = 0; i < 5; i++) {
  const a = -90 + 72 * i;
  bloom.push([...polar(CX, CY, 3.2, a - 36), 0.3], polar(CX, CY, 5.9, a - 17), polar(CX, CY, 6.8, a), polar(CX, CY, 5.9, a + 17));
}
// Bud: an upright teardrop, pointed at the top, same 20 points.
const bud = align(
  ellipsePts(12, 9.6, 4.8, 5.8, 20).map(([x, y], i) => {
    const t = (9.6 - y) / 5.8;
    const w = t > 0 ? 1 - 0.5 * t * t : 1 - 0.05 * t * t;
    return i === 0 ? [x, y - 0.6, 0.3] : [12 + (x - 12) * w, y];
  }),
  bloom,
);

export default registerMorpCon(defineMorpCon({
  name: 'bud-flower',
  title: 'Bud to Flower',
  category: 'nature',
  tier: 'paid',
  tags: ['bud', 'flower', 'bloom', 'blossom', 'spring', 'grow', 'plant', 'open', 'nature'],
  states: ['bud', 'bloom'],
  duration: 680,
  parts: {
    stem: { d: line(12, 21, 12, 15.4), bloom: { d: line(12, 21, 12, 12) } },
    leaf: { d: blob([[12, 20.2, 0], [13.4, 17.6], [17.4, 16.4, 0], [16.4, 19.2]]), origin: [12, 20.2], bloom: { rotate: -6 } },
    head: { d: blob(bud), origin: [12, 14], bloom: { d: blob(bloom) } },
    fold: { d: blob([[9.4, 7.8], [11.6, 11.4], [12, 15.2]], { closed: false }), bloom: { draw: 0, opacity: 0 } },
    center: { d: circle(CX, CY, 1.1), fill: 1, scale: 0, origin: [CX, CY], bloom: { scale: 1 } },
  },
  transitions: {
    'bud>bloom': {
      fold: { span: 0.3 },
      stem: { span: 0.6, ease: 'out' },
      head: { delay: 0.1, span: 0.75, ease: 'outBack' },
      leaf: { delay: 0.1, span: 0.7 },
      center: { delay: 0.6, span: 0.4, ease: 'outBack', pop: 0.3 },
    },
    'bloom>bud': {
      center: { span: 0.25 },
      head: { delay: 0.1, span: 0.75, ease: 'inOut' },
      stem: { delay: 0.2, span: 0.6 },
      leaf: { delay: 0.1, span: 0.7 },
      fold: { delay: 0.65, span: 0.35 },
    },
  },
}));

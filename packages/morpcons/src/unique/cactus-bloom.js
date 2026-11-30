/** @mc-source  Cactus → Bloom — the little bud on top of the cactus opens into a flower and the arms lift. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, polar, rect } from '../shapes.js';

const CX = 12, CY = 6.1;

// Flower: five rounded petals, 4 points each.
const flower = [];
for (let i = 0; i < 5; i++) {
  const a = -90 + 72 * i;
  flower.push([...polar(CX, CY, 1.9, a - 36), 0.3], polar(CX, CY, 3.6, a - 18), polar(CX, CY, 4.2, a), polar(CX, CY, 3.6, a + 18));
}
// Bud: a small teardrop sitting on the trunk, same 20 points.
const bud = align(
  ellipsePts(12, 7.3, 2.1, 2.3, 20).map(([x, y], i) => {
    const t = (7.3 - y) / 2.3;
    const w = t > 0 ? 1 - 0.5 * t * t : 1;
    return i === 0 ? [x, y - 0.5, 0.3] : [12 + (x - 12) * w, y];
  }),
  flower,
);

const arm = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'cactus-bloom',
  title: 'Cactus to Bloom',
  category: 'nature',
  tier: 'paid',
  tags: ['cactus', 'flower', 'bloom', 'desert', 'plant', 'succulent', 'blossom', 'resilience', 'surprise'],
  states: ['cactus', 'bloom'],
  duration: 640,
  parts: {
    trunk: { d: rect(9, 9.4, 6, 12.1, 3) },
    armL: {
      d: arm([[9, 17.4, 0], [7, 17.4], [5, 15.8], [5, 12.6, 0]]),
      bloom: { d: arm([[9, 17.4, 0], [7, 17], [4.6, 14.8], [4, 11.6, 0]]) },
    },
    armR: {
      d: arm([[15, 15, 0], [17, 15], [19, 13.4], [19, 10.6, 0]]),
      bloom: { d: arm([[15, 15, 0], [17, 14.6], [19.4, 12.4], [20, 9.6, 0]]) },
    },
    flower: { d: blob(bud), origin: [12, 9.4], bloom: { d: blob(flower) } },
  },
  transitions: {
    'cactus>bloom': {
      flower: { span: 0.8, ease: 'outBack', pop: 0.12 },
      armL: { delay: 0.35, span: 0.65, ease: 'spring' },
      armR: { delay: 0.4, span: 0.6, ease: 'spring' },
    },
    'bloom>cactus': {
      armL: { span: 0.5 },
      armR: { span: 0.5 },
      flower: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));

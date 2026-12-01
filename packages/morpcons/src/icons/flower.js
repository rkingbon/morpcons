/** @mc-source  Flower: wilted ↔ fresh — the drooping stem straightens and the petals lift and open around the center. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle } from '../shapes.js';

const rad = (d) => (d * Math.PI) / 180;
const C = [12, 8]; // fresh head center

// Five round petals as one outline: tip (r 5) and valley (r 2.9) per petal, a valley straight down for the stem.
const petals = [];
for (let i = 0; i < 5; i++) {
  const a = 90 + 36 + i * 72; // petal tips between the valleys; one valley sits at 90° (down)
  const v = 90 + i * 72;
  petals.push([C[0] + 3.3 * Math.cos(rad(v)), C[1] + 3.3 * Math.sin(rad(v)), 0.4]);
  petals.push([C[0] + 5.6 * Math.cos(rad(a - 18)), C[1] + 5.6 * Math.sin(rad(a - 18))]);
  petals.push([C[0] + 5.6 * Math.cos(rad(a + 18)), C[1] + 5.6 * Math.sin(rad(a + 18))]);
}

// Wilted: the head hangs to the right, petals pinched together and pointing down.
const W = [16.2, 11.2];
const ROT = 125;
const wilt = ([x, y, k = 1], pinch = 1) => {
  let dx = (x - C[0]) * 0.62 * pinch, dy = (y - C[1]) * 0.9 * pinch;
  const c = Math.cos(rad(ROT)), s = Math.sin(rad(ROT));
  return [W[0] + dx * c - dy * s, W[1] + dx * s + dy * c, k];
};
const wilted = petals.map((p) => wilt(p, 0.92));
const valley = petals[0];
const wValley = wilted[0];

export default registerMorpCon(defineMorpCon({
  name: 'flower',
  title: 'Flower',
  category: 'outdoors',
  tier: 'free',
  tags: ['flower', 'bloom', 'garden', 'plant', 'spring'],
  states: ['wilted', 'fresh'],
  duration: 640,
  parts: {
    stem: {
      d: blob([[12, 21.5], [11.6, 16], [13.6, 12.6], wValley.slice(0, 2)], { closed: false }),
      fresh: { d: blob([[12, 21.5], [12, 17.5], [12, 13.5], valley.slice(0, 2)], { closed: false }) },
    },
    leaf: {
      d: blob([[12, 18.5, 0], [13.6, 19.8], [15.5, 21, 0], [14.2, 18.8]]),
      fresh: { d: blob([[12, 17.5, 0], [14.6, 17.4], [16.5, 14.8, 0], [13.6, 15.2]]) },
    },
    petals: { d: blob(wilted), fresh: { d: blob(petals) } },
    center: { d: circle(...wilt([C[0], C[1], 1]).slice(0, 2), 0.9), fresh: { d: circle(C[0], C[1], 1) } },
  },
  transitions: {
    'wilted>fresh': {
      stem: { span: 0.75, ease: 'outBack' },
      leaf: { delay: 0.1, span: 0.7, ease: 'outBack' },
      petals: { delay: 0.15, span: 0.85, ease: 'spring' },
      center: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
    'fresh>wilted': {
      petals: { span: 0.85, ease: 'inOut' },
      center: { span: 0.85, ease: 'inOut' },
      stem: { delay: 0.1, span: 0.9, ease: 'inOut' },
      leaf: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));

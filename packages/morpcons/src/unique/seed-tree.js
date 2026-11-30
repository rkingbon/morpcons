/** @mc-source  Seed → Sprout → Tree — the seed splits open into two leaves on a stem, then the leaves swell into a round crown. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { align, blob, ellipsePts, line } from '../shapes.js';

const N = 16;

// Sprout: two leaves joined at the top of the stem, one outline, clockwise from the joint.
const sprout = [
  [12, 13.4, 0], [9.6, 13.1], [7, 11.6], [5.3, 9.2], [4.6, 6.4, 0.2], [7.4, 6.6], [10, 8.2], [11.4, 10.4],
  [12, 11.8, 0], [12.6, 9.8], [14.2, 7.2], [16.8, 5.4], [19.4, 4.8, 0.2], [19.2, 7.8], [17.2, 10.8], [14.6, 12.6],
];
// Tree crown: a softly lobed circle.
const crown = align(
  ellipsePts(12, 9.4, 1, 1, N).map(([x, y], i) => {
    const r = i === 8 ? 5.6 : i === 7 || i === 9 ? 6 : [7.1, 6.8, 5.9, 6.8][i % 4];
    const p = [12 + (x - 12) * r, 9.4 + (y - 9.4) * r * 0.94];
    return i % 4 === 2 ? [...p, 0.35] : p;
  }),
  sprout,
);
// Seed: an upright almond, pointed at the top.
const seed = align(
  ellipsePts(12, 13.4, 4.2, 5.2, N).map(([x, y], i) => {
    const t = (13.4 - y) / 5.2; // 1 at top, -1 at bottom
    const w = t > 0 ? 1 - 0.45 * t * t : 1 - 0.1 * t * t;
    return i === 0 ? [x, y, 0.35] : [12 + (x - 12) * w, y];
  }),
  sprout,
);

export default registerMorpCon(defineMorpCon({
  name: 'seed-tree',
  title: 'Seed to Tree',
  category: 'nature',
  tier: 'free',
  tags: ['seed', 'sprout', 'tree', 'plant', 'grow', 'growth', 'nature', 'progress', 'startup', 'eco'],
  states: ['seed', 'sprout', 'tree'],
  duration: 680,
  parts: {
    ground: { d: line(4.5, 20.5, 19.5, 20.5) },
    body: { d: blob(seed), origin: [12, 13.4], sprout: { d: blob(sprout) }, tree: { d: blob(crown) } },
    seam: { d: blob([[12, 10.6], [11.2, 13.4], [12, 16.4]], { closed: false }), sprout: { draw: 0, opacity: 0 }, tree: { draw: 0, opacity: 0 } },
    stem: { d: line(12, 20.5, 12, 19), draw: 0, sprout: { d: line(12, 20.5, 12, 13.4), draw: 1 }, tree: { d: line(12, 20.5, 12, 15), draw: 1 } },
    branch: { d: blob([[9.6, 10.8], [11, 12.8], [12, 15], [13.2, 12.6], [14.6, 11]], { closed: false }), draw: 0, opacity: 0, origin: [12, 15], tree: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'seed>sprout': {
      seam: { span: 0.25 },
      stem: { delay: 0.1, span: 0.55, ease: 'out' },
      body: { delay: 0.15, span: 0.85, ease: 'spring' },
    },
    'sprout>tree': {
      stem: { span: 0.6 },
      body: { span: 0.75, ease: 'outBack', pop: 0.08 },
      branch: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'seed>tree': {
      seam: { span: 0.2 },
      stem: { delay: 0.1, span: 0.5, ease: 'out' },
      body: { delay: 0.1, span: 0.8, ease: 'outBack', pop: 0.08 },
      branch: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'tree>sprout': {
      branch: { span: 0.25 },
      body: { delay: 0.15, span: 0.85, ease: 'inOut' },
      stem: { delay: 0.2, span: 0.6 },
    },
    'sprout>seed': {
      stem: { span: 0.45, ease: 'in' },
      body: { delay: 0.1, span: 0.75, ease: 'inOut' },
      seam: { delay: 0.7, span: 0.3 },
    },
    'tree>seed': {
      branch: { span: 0.25 },
      stem: { delay: 0.1, span: 0.5, ease: 'in' },
      body: { delay: 0.15, span: 0.75, ease: 'inOut' },
      seam: { delay: 0.75, span: 0.25 },
    },
  },
  loops: {
    sprout: (t) => ({ body: { rotate: Math.sin(t / 700) * 3 } }),
  },
}));

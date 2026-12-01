/** @mc-source  Carrot: growing ↔ pulled — the carrot rises out of the soil and swings to a diagonal while its leafy top wiggles. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, rect } from '../shapes.js';

// Upright carrot (pulled pose before rotation): flat top at y 9.5, tip at y 21.
const body = [[8.8, 9.5, 0.3], [15.2, 9.5, 0.3], [14.2, 14.5], [12, 21, 0], [9.8, 14.5]];
const leaves = [[[12, 9.5], [9, 4.5]], [[12, 9.5], [12, 3]], [[12, 9.5], [15, 4.5]]];

// Rotate around the carrot's middle, then shift down.
const pose = (deg, dy) => ([x, y, ...k]) => {
  const a = (deg * Math.PI) / 180;
  const dx0 = x - 12, dy0 = y - 13;
  return [12 + dx0 * Math.cos(a) - dy0 * Math.sin(a), 13 + dx0 * Math.sin(a) + dy0 * Math.cos(a) + dy, ...k];
};
const grow = pose(0, 4.5);
const pulled = pose(40, -0.3);
const leaf = (i, p) => line(...p(leaves[i][0]), ...p(leaves[i][1]));
const base = pulled([12, 9.5]);

export default registerMorpCon(defineMorpCon({
  name: 'carrot',
  title: 'Carrot',
  category: 'food',
  tier: 'paid',
  tags: ['carrot', 'vegetable', 'veggie', 'harvest', 'produce'],
  states: ['growing', 'pulled'],
  duration: 620,
  parts: {
    ground: { role: 'mask', d: rect(-4, 18, 32, 10), fill: 1, pulled: { y: 12 } },
    soil: { d: line(3, 17, 21, 17), pulled: { draw: 0, opacity: 0 } },
    body: { d: blob(body.map(grow)), mask: 'ground', pulled: { d: blob(body.map(pulled)) } },
    leafA: { d: leaf(0, grow), origin: base, pulled: { d: leaf(0, pulled) } },
    leafB: { d: leaf(1, grow), origin: base, pulled: { d: leaf(1, pulled) } },
    leafC: { d: leaf(2, grow), origin: base, pulled: { d: leaf(2, pulled) } },
  },
  transitions: {
    'growing>pulled': {
      body: { span: 0.75, ease: 'outBack' },
      ground: { delay: 0.25, span: 0.5 },
      soil: { delay: 0.2, span: 0.5 },
      leafA: { span: 0.95, ease: 'out', wiggle: 12 },
      leafB: { span: 0.95, ease: 'out', wiggle: 12 },
      leafC: { span: 0.95, ease: 'out', wiggle: 12 },
    },
    'pulled>growing': {
      soil: { span: 0.4 },
      ground: { span: 0.3 },
      body: { delay: 0.1, span: 0.9, ease: 'inOut' },
      leafA: { delay: 0.1, span: 0.9 },
      leafB: { delay: 0.1, span: 0.9 },
      leafC: { delay: 0.1, span: 0.9 },
    },
  },
}));

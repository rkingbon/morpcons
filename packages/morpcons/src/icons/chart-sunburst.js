/** @mc-source  Sunburst Chart: collapsed ↔ expanded — an outer ring of arc segments unfolds from the inner ring and spreads out around the centre. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

// Three outer segments with uneven spans, like data. Gaps stay constant.
const segs = [[-82, 28], [38, 100], [112, 188]];
const parts = {
  core: { d: circle(12, 12, 1.5), fill: 1 },
  ring: { d: circle(12, 12, 5.5) },
};
const t1 = {};
const t2 = {};
segs.forEach(([a0, a1], i) => {
  parts[`seg${i}`] = { d: arc(12, 12, 5.5, a0, a1), draw: 0, expanded: { d: arc(12, 12, 9, a0, a1), draw: 1 } };
  t1[`seg${i}`] = { delay: i * 0.1, span: 0.7, ease: 'outBack' };
  t2[`seg${i}`] = { delay: (2 - i) * 0.08, span: 0.65, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-sunburst',
  title: 'Sunburst Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['sunburst', 'hierarchy', 'radial', 'rings', 'breakdown'],
  states: ['collapsed', 'expanded'],
  duration: 620,
  parts,
  transitions: { 'collapsed>expanded': t1, 'expanded>collapsed': t2 },
}));

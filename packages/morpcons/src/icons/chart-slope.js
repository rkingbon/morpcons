/** @mc-source  Slope Chart: before ↔ after — the two lines between the posts pivot from crossing each other to both climbing, their end dots riding along. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const X0 = 8;
const X1 = 16;
const L = { a: [8, 15], b: [17, 9.5] }; // before: left y, right y
const R = { a: [8, 5], b: [17, 14] };

const parts = {
  postL: { d: line(3.5, 3.5, 3.5, 20.5) },
  postR: { d: line(20.5, 3.5, 20.5, 20.5) },
};
const t1 = {};
const t2 = {};
['a', 'b'].forEach((k, i) => {
  const [y0, y1] = [L[k][0], L[k][1]];
  const [z0, z1] = [R[k][0], R[k][1]];
  parts[k] = { d: line(X0, y0, X1, y1), after: { d: line(X0, z0, X1, z1) } };
  parts[`${k}0`] = { d: circle(X0, y0, 1.2), fill: 1, after: { d: circle(X0, z0, 1.2) } };
  parts[`${k}1`] = { d: circle(X1, y1, 1.2), fill: 1, after: { d: circle(X1, z1, 1.2) } };
  t1[k] = t1[`${k}0`] = t1[`${k}1`] = { delay: i * 0.12, span: 0.7, ease: 'outBack' };
  t2[k] = t2[`${k}0`] = t2[`${k}1`] = { delay: (1 - i) * 0.12, span: 0.7, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-slope',
  title: 'Slope Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['slope', 'before after', 'change', 'comparison', 'rank'],
  states: ['before', 'after'],
  duration: 600,
  parts,
  transitions: { 'before>after': t1, 'after>before': t2 },
}));

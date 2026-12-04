/** @mc-source  Lollipop Chart: low ↔ high — thin stems grow upward and the dots on top pop as they arrive. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const xs = [8, 13, 18];
const low = [14, 11.5, 15];
const high = [8.5, 5.5, 10];
const DOT = 1.4;
const BASE = 18;

const parts = { axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' } };
const t1 = {};
const t2 = {};
xs.forEach((x, i) => {
  parts[`stem${i}`] = { d: line(x, BASE, x, low[i] + DOT), high: { d: line(x, BASE, x, high[i] + DOT) } };
  parts[`dot${i}`] = {
    d: circle(x, low[i], DOT),
    fill: 1,
    origin: [x, high[i]],
    high: { d: circle(x, high[i], DOT) },
  };
  t1[`stem${i}`] = { delay: i * 0.12, span: 0.6, ease: 'outBack' };
  t1[`dot${i}`] = { delay: i * 0.12, span: 0.6, ease: 'outBack', pop: 0.25 };
  t2[`stem${i}`] = { delay: i * 0.08, span: 0.6, ease: 'inOut' };
  t2[`dot${i}`] = { delay: i * 0.08, span: 0.6, ease: 'inOut' };
});

export default registerMorpCon(defineMorpCon({
  name: 'chart-lollipop',
  title: 'Lollipop Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['lollipop', 'dot plot', 'stems', 'values', 'chart'],
  states: ['low', 'high'],
  duration: 620,
  parts,
  transitions: { 'low>high': t1, 'high>low': t2 },
}));

/** @mc-source  Pivot Table: rows ↔ columns — the header row and first column trade places while the curved arrow flips over. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polar, rect } from '../shapes.js';

// Curved arrow sweeping round the header corner: centre (9, 9), radius 9, from 20° to 70°.
const C = 9;
const R = 9;
const A0 = 20;
const A1 = 70;
const S = 2.2;
const rad = (d) => (d * Math.PI) / 180;

// open V head at point p pointing along unit direction (dx, dy)
function head(p, dx, dy) {
  const bx = p[0] - dx * S;
  const by = p[1] - dy * S;
  return poly([bx - dy * S, by + dx * S], p, [bx + dy * S, by - dx * S]);
}
const p0 = polar(C, C, R, A0);
const p1 = polar(C, C, R, A1);
// clockwise tangent at angle a is (-sin a, cos a)
const headEnd = head(p1, -Math.sin(rad(A1)), Math.cos(rad(A1)));

// flip around the chord's midpoint so the ends swap and the bow turns inward
const O = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];

export default registerMorpCon(defineMorpCon({
  name: 'table-pivot',
  title: 'Pivot Table',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['pivot', 'table', 'transpose', 'group', 'summarize'],
  states: ['rows', 'columns'],
  duration: 600,
  parts: {
    frame: { d: rect(3, 3, 18, 18, 2.5) },
    // in "rows" the header row spans the full width; in "columns" the first column spans the full height
    header: { d: line(3, 9, 21, 9), columns: { d: line(9, 9, 21, 9) } },
    first: { d: line(9, 9, 9, 21), columns: { d: line(9, 3, 9, 21) } },
    arrow: { d: arc(C, C, R, A0, A1), origin: O, columns: { rotate: 180 } },
    head: { d: headEnd, origin: O, columns: { rotate: 180 } },
  },
  timing: {
    header: { span: 0.7, ease: 'inOut' },
    first: { delay: 0.1, span: 0.7, ease: 'inOut' },
    arrow: { delay: 0.1, span: 0.9, ease: 'outBack' },
    head: { delay: 0.1, span: 0.9, ease: 'outBack' },
  },
}));

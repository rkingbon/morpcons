/** @mc-source  Anomaly: normal ↔ anomaly — one point of the calm line jumps into a sharp spike and a ring draws around the outlier. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const PX = 12;
const PY = 6;
const calm = [[2.5, 14.5], [6, 12.5], [9, 14.5], [PX, 13], [15, 14.5], [18, 12.5], [21.5, 14]];
const spike = calm.map((p, i) => (i === 3 ? [PX, PY] : p));

export default registerMorpCon(defineMorpCon({
  name: 'chart-anomaly',
  title: 'Anomaly',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['anomaly', 'outlier', 'spike', 'detection', 'alert'],
  states: ['normal', 'anomaly'],
  duration: 600,
  parts: {
    // Clears the line inside the ring so the spike stops at it.
    hole: { role: 'mask', d: circle(PX, PY, 3.5), draw: 0, anomaly: { draw: 1, fill: 1 } },
    line: { d: poly(...calm), mask: 'hole', anomaly: { d: poly(...spike) } },
    ring: { d: circle(PX, PY, 3.5), draw: 0, anomaly: { draw: 1 } },
    dot: { d: circle(PX, PY, 1), fill: 1, scale: 0, origin: [PX, PY], anomaly: { scale: 1 } },
  },
  transitions: {
    'normal>anomaly': {
      line: { span: 0.5, ease: 'outBack' },
      dot: { delay: 0.35, span: 0.35, ease: 'outBack' },
      hole: { delay: 0.45, span: 0.55, ease: 'out' },
      ring: { delay: 0.45, span: 0.55, ease: 'out', pop: 0.15 },
    },
    'anomaly>normal': {
      ring: { span: 0.4 }, hole: { span: 0.4 }, dot: { span: 0.35 },
      line: { delay: 0.3, span: 0.7 },
    },
  },
}));

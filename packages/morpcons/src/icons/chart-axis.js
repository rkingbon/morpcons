/** @mc-source  Plot Point: empty ↔ plotted — dashed guides slide out from both axes and meet where a point pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const PX = 16;
const PY = 8;

export default registerMorpCon(defineMorpCon({
  name: 'chart-axis',
  title: 'Plot Point',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['axes', 'plot', 'point', 'coordinate', 'xy'],
  states: ['empty', 'plotted'],
  duration: 560,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    // Guide dashes start folded into the axes, then slide out toward the point.
    h1: { d: line(3, PY, 3, PY), opacity: 0, plotted: { d: line(6.5, PY, 7.5, PY), opacity: 1 } },
    h2: { d: line(3, PY, 3, PY), opacity: 0, plotted: { d: line(11, PY, 12, PY), opacity: 1 } },
    v1: { d: line(PX, 21, PX, 21), opacity: 0, plotted: { d: line(PX, 17, PX, 16), opacity: 1 } },
    v2: { d: line(PX, 21, PX, 21), opacity: 0, plotted: { d: line(PX, 12.5, PX, 11.5), opacity: 1 } },
    point: { d: circle(PX, PY, 1.5), fill: 1, scale: 0, origin: [PX, PY], plotted: { scale: 1 } },
  },
  transitions: {
    'empty>plotted': {
      h1: { span: 0.45, ease: 'out' }, h2: { span: 0.6, ease: 'out' },
      v1: { span: 0.45, ease: 'out' }, v2: { span: 0.6, ease: 'out' },
      point: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0.2 },
    },
    'plotted>empty': {
      point: { span: 0.35, ease: 'in' },
      h1: { delay: 0.3, span: 0.7 }, h2: { delay: 0.2, span: 0.7 },
      v1: { delay: 0.3, span: 0.7 }, v2: { delay: 0.2, span: 0.7 },
    },
  },
}));

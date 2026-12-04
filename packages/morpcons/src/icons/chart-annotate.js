/** @mc-source  Annotate Chart: idle ↔ annotated — a leader line draws up from a point on the line and a callout bubble pops open on top. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'chart-annotate',
  title: 'Annotate Chart',
  category: 'data-visuals',
  tier: 'paid',
  tags: ['annotation', 'note', 'callout', 'label', 'chart'],
  states: ['idle', 'annotated'],
  duration: 600,
  parts: {
    axis: { d: 'M 3 3 L 3 19 A 2 2 0 0 0 5 21 L 21 21' },
    line: { d: poly([6.5, 18], [10, 15], [14, 17], [19, 11.5]) },
    point: { d: circle(10, 15, 1.2), fill: 1 },
    leader: { d: line(10, 12.8, 10, 9.5), draw: 0, annotated: { draw: 1 } },
    bubble: {
      d: rect(10, 9.5, 0, 0, 0),
      opacity: 0,
      annotated: { d: rect(6, 3.5, 11.5, 6, 1.5), opacity: 1 },
    },
  },
  transitions: {
    'idle>annotated': {
      leader: { span: 0.45, ease: 'out' },
      bubble: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
    'annotated>idle': {
      bubble: { span: 0.55, ease: 'inOut' },
      leader: { delay: 0.45, span: 0.5 },
    },
  },
}));

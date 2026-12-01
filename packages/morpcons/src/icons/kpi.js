/** @mc-source  KPI Card: idle → up | down — the delta mark flips up or down and the bar under the number grows or shrinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const flat = polygon([15, 10], [17, 10], [19, 10]);
const upTri = polygon([15, 11.5], [17, 8], [19, 11.5]);
const downTri = polygon([15, 8.5], [17, 12], [19, 8.5]);

export default registerMorpCon(defineMorpCon({
  name: 'kpi',
  title: 'KPI Card',
  category: 'data-visuals',
  tier: 'free',
  tags: ['kpi', 'metric', 'stat', 'scorecard', 'delta'],
  states: ['idle', 'up', 'down'],
  duration: 520,
  parts: {
    card: { d: rect(3, 4, 18, 16, 3) },
    value: { d: line(7, 10, 11.5, 10) },
    delta: { d: flat, up: { d: upTri, fill: 1 }, down: { d: downTri, fill: 1 } },
    bar: { d: line(7, 15.5, 13, 15.5), up: { d: line(7, 15.5, 17, 15.5) }, down: { d: line(7, 15.5, 9, 15.5) } },
  },
  transitions: {
    'idle>up': { delta: { ease: 'outBack', hop: 1.2 }, bar: { delay: 0.2, span: 0.8, ease: 'outBack' } },
    'idle>down': { delta: { ease: 'outBack' }, bar: { delay: 0.2, span: 0.8, ease: 'out' } },
    'up>down': { delta: { ease: 'outBack' }, bar: { delay: 0.15, span: 0.85, ease: 'out' } },
    'down>up': { delta: { ease: 'outBack', hop: 1.2 }, bar: { delay: 0.15, span: 0.85, ease: 'outBack' } },
    'up>idle': { delta: { span: 0.7 }, bar: { delay: 0.1, span: 0.9 } },
    'down>idle': { delta: { span: 0.7 }, bar: { delay: 0.1, span: 0.9 } },
  },
}));

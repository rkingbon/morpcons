/** @mc-source  Threshold: below ↔ above — the line chart climbs across the dashed limit line and a dot flashes where it crosses. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'threshold',
  title: 'Threshold',
  category: 'alerts',
  tier: 'paid',
  tags: ['threshold', 'limit', 'alert', 'monitoring', 'spike', 'exceeded'],
  states: ['below', 'above'],
  duration: 680,
  parts: {
    axis: { d: poly([3, 3], [3, 21], [21, 21]) },
    limit: { d: 'M 6 9 L 8 9 M 10.5 9 L 12.5 9 M 15 9 L 17 9 M 19.5 9 L 21 9' },
    trend: {
      d: poly([6, 17.5], [10, 13.5], [14, 15.5], [19, 12]),
      above: { d: poly([6, 17.5], [10, 13.5], [14, 12.5], [19, 5]) },
    },
    hit: { d: circle(19, 5, 1.7), origin: [19, 5], opacity: 0, scale: 0, above: { opacity: 1, scale: 1, fill: 1 } },
  },
  loops: { above: (t) => ({ hit: { opacity: 0.6 + 0.4 * Math.abs(Math.cos(t / 260)) } }) },
  timing: {
    trend: { span: 0.6, ease: 'inOut' },
    hit: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'below>above': { hit: { delay: 0.5, span: 0.5, ease: 'outBack', flash: 1 } },
    'above>below': { hit: { delay: 0, span: 0.3, ease: 'in' }, trend: { delay: 0.15, span: 0.6 } },
  },
}));

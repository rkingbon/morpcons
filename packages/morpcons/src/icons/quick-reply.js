/** @mc-source  Quick Reply: idle → sent — the bolt flashes solid and the bubble zips right, trailing speed lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const bub = (x0, y0, x1, y1) =>
  `M ${x1} ${y1 - 2} A 2 2 0 0 1 ${x1 - 2} ${y1} L ${x0 + 4} ${y1} L ${x0} ${y1 + 4} L ${x0} ${y0 + 2} A 2 2 0 0 1 ${x0 + 2} ${y0} L ${x1 - 2} ${y0} A 2 2 0 0 1 ${x1} ${y0 + 2} Z`;
const bolt = (dx) => polygon([12.75 + dx, 5.5], [9 + dx, 10.5], [12 + dx, 10.5], [11.25 + dx, 14.5], [15 + dx, 9.5], [12 + dx, 9.5]);

export default registerMorpCon(defineMorpCon({
  name: 'quick-reply',
  title: 'Quick Reply',
  category: 'messaging',
  tier: 'paid',
  tags: ['quick reply', 'instant reply', 'canned response', 'shortcut', 'chat', 'template'],
  states: ['idle', 'sent'],
  revert: { sent: 1600 },
  duration: 520,
  parts: {
    bubble: { d: bub(3, 3, 21, 17), origin: [12, 10], sent: { d: bub(7, 3, 22, 17) } },
    bolt: { d: bolt(0), origin: [12, 10], sent: { d: bolt(2.5), fill: 1 } },
    lineA: { d: line(5, 7.5, 5, 7.5), opacity: 0, sent: { d: line(2, 7.5, 4.5, 7.5), opacity: 1 } },
    lineB: { d: line(5, 11.5, 5, 11.5), opacity: 0, sent: { d: line(2, 11.5, 4.5, 11.5), opacity: 1 } },
  },
  transitions: {
    'idle>sent': {
      bolt: { span: 0.6, ease: 'outBack', pop: 0.2 },
      bubble: { delay: 0.2, span: 0.8, ease: 'outBack' },
      lineA: { delay: 0.3, span: 0.7, ease: 'out' },
      lineB: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'sent>idle': {
      lineA: { span: 0.4 },
      lineB: { span: 0.4 },
      bubble: { delay: 0.15, span: 0.85 },
      bolt: { delay: 0.15, span: 0.85 },
    },
  },
}));

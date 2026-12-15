/** @mc-source  Dimensions: idle ↔ measured — dimension lines grow out between the end ticks along the box's width and height. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'dimensions',
  title: 'Dimensions',
  category: 'geometry',
  tier: 'paid',
  tags: ['dimensions', 'width', 'height', 'size', 'measure'],
  states: ['idle', 'measured'],
  duration: 620,
  parts: {
    box: { d: rect(9, 9, 11, 11, 1.5) },
    wa: { d: line(9, 2.5, 9, 5.5) },
    wb: { d: line(20, 2.5, 20, 5.5) },
    ha: { d: line(2.5, 9, 5.5, 9) },
    hb: { d: line(2.5, 20, 5.5, 20) },
    w: { d: line(14.5, 4, 14.5, 4), opacity: 0, measured: { d: line(9, 4, 20, 4), opacity: 1 } },
    h: { d: line(4, 14.5, 4, 14.5), opacity: 0, measured: { d: line(4, 9, 4, 20), opacity: 1 } },
  },
  timing: {
    w: { span: 0.7, ease: 'out' },
    h: { delay: 0.25, span: 0.7, ease: 'out' },
  },
  transitions: {
    'measured>idle': { h: { delay: 0, span: 0.6, ease: 'in' }, w: { delay: 0.15, span: 0.6, ease: 'in' } },
  },
}));

/** @mc-source  Grid Overlay: off ↔ on — rule-of-thirds lines draw across the frame from their edge ticks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const X1 = 9, X2 = 15, Y1 = 9.3, Y2 = 14.7;

export default registerMorpCon(defineMorpCon({
  name: 'grid-overlay',
  title: 'Grid Overlay',
  category: 'camera',
  tier: 'paid',
  tags: ['grid', 'overlay', 'thirds', 'composition'],
  states: ['off', 'on'],
  duration: 640,
  parts: {
    frame: { d: rect(3, 4, 18, 16, 2.5) },
    v1: { d: line(X1, 4, X1, 6.5), on: { d: line(X1, 4, X1, 20) } },
    v2: { d: line(X2, 20, X2, 17.5), on: { d: line(X2, 20, X2, 4) } },
    h1: { d: line(21, Y1, 18.5, Y1), on: { d: line(21, Y1, 3, Y1) } },
    h2: { d: line(3, Y2, 5.5, Y2), on: { d: line(3, Y2, 21, Y2) } },
  },
  timing: {
    v1: { span: 0.6, ease: 'out' },
    v2: { delay: 0.12, span: 0.6, ease: 'out' },
    h1: { delay: 0.24, span: 0.6, ease: 'out' },
    h2: { delay: 0.36, span: 0.6, ease: 'out' },
  },
}));

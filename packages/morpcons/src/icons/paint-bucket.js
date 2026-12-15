/** @mc-source  Paint Bucket: empty ↔ filled — the tipped bucket pours a stream of paint that lands as a filled drop. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, polygon } from '../shapes.js';

const ORIGIN = [9, 10];

export default registerMorpCon(defineMorpCon({
  name: 'paint-bucket',
  title: 'Paint Bucket',
  category: 'creative',
  tier: 'free',
  tags: ['paint', 'bucket', 'fill', 'color'],
  states: ['empty', 'filled'],
  duration: 620,
  parts: {
    bucket: { d: polygon([3, 10], [9, 4], [15, 10], [9, 16]), origin: ORIGIN, filled: { rotate: 8 } },
    handle: { d: 'M 6 7 Q 3.5 3 7.5 2', origin: ORIGIN, filled: { rotate: 8 } },
    rim: { d: line(4.5, 11.5, 13.5, 11.5), origin: ORIGIN, opacity: 0, filled: { opacity: 1, rotate: 8 } },
    stream: { d: 'M 15 10.5 Q 18.5 11.5 18.5 15', draw: 0, filled: { draw: 1 } },
    drop: {
      d: blob([[18.5, 15.5], [20.5, 18.5], [18.5, 21], [16.5, 18.5]]),
      origin: [18.5, 18.5], opacity: 0, scale: 0.3, filled: { opacity: 1, scale: 1, fill: 1 },
    },
  },
  timing: {
    bucket: { span: 0.4, ease: 'out' },
    handle: { span: 0.4, ease: 'out' },
    rim: { span: 0.4, ease: 'out' },
    stream: { delay: 0.2, span: 0.5, ease: 'in' },
    drop: { delay: 0.55, span: 0.45, ease: 'outBack' },
  },
}));

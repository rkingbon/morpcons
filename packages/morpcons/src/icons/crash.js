/** @mc-source  Crash: running ↔ crashed — the window's content line cracks into a jagged zigzag edge to edge and the frame tilts askew. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const tilt = { origin: [12, 20], crashed: { rotate: -7 } };

export default registerMorpCon(defineMorpCon({
  name: 'crash',
  title: 'Crash',
  category: 'alerts',
  tier: 'paid',
  tags: ['crash', 'app crash', 'error', 'broken', 'failure', 'bug'],
  states: ['running', 'crashed'],
  duration: 640,
  parts: {
    frame: { d: rect(3.5, 4, 17, 15, 2), ...tilt },
    bar: { d: line(3.5, 8.5, 20.5, 8.5), ...tilt },
    d1: { d: circle(6.5, 6.25, 0.2), ...tilt },
    d2: { d: circle(9, 6.25, 0.2), ...tilt },
    crack: {
      d: poly([7, 12.5], [9.5, 12.5], [12, 12.5], [14.5, 12.5], [17, 12.5]),
      ...tilt,
      crashed: { d: poly([3.5, 13], [8, 11], [10.5, 16], [14, 11.5], [20.5, 15]), rotate: -7 },
    },
    text: { d: line(7, 15.5, 13, 15.5), ...tilt, crashed: { rotate: -7, opacity: 0, draw: 0 } },
  },
  timing: {
    crack: { span: 0.45, ease: 'outBack' },
    text: { span: 0.3, ease: 'in' },
    frame: { delay: 0.3, span: 0.7, ease: 'spring' },
    bar: { delay: 0.3, span: 0.7, ease: 'spring' },
    d1: { delay: 0.3, span: 0.7, ease: 'spring' },
    d2: { delay: 0.3, span: 0.7, ease: 'spring' },
  },
}));

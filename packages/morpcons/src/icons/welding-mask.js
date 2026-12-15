/** @mc-source  Welding Mask: up ↔ down — the dark lens flips down from the brow to cover the eyes and sparks spray out below the chin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const shell = 'M 5 9 C 5 5.2 8 3 12 3 C 16 3 19 5.2 19 9 L 19 13 C 19 15.9 16 18 12 18 C 8 18 5 15.9 5 13 Z';
const spark = (x1, x2) => ({
  d: line(x1, 19.5, x1, 19.5),
  opacity: 0,
  down: { d: line(x1, 19.5, x2, 21), opacity: 1 },
});

export default registerMorpCon(defineMorpCon({
  name: 'welding-mask',
  title: 'Welding Mask',
  category: 'workshop',
  tier: 'paid',
  tags: ['welding', 'mask', 'helmet', 'safety', 'weld'],
  states: ['up', 'down'],
  duration: 560,
  parts: {
    shell: { d: shell },
    // the lens is a thin bar at the brow while up, a full window over the eyes while down
    lens: { d: rect(8.5, 5.8, 7, 1.2, 0.6), down: { d: rect(8, 8.5, 8, 4.5, 1), fill: 1 } },
    eyeL: { d: circle(10, 11, 0.6), fill: 1, down: { opacity: 0 } },
    eyeR: { d: circle(14, 11, 0.6), fill: 1, down: { opacity: 0 } },
    s1: spark(9.5, 8),
    s2: spark(12, 12),
    s3: spark(14.5, 16),
  },
  loops: {
    down: (t) => {
      const f = (k) => 0.4 + 0.6 * Math.abs(Math.sin(t / 90 + k));
      return { s1: { opacity: f(0) }, s2: { opacity: f(1.3) }, s3: { opacity: f(2.4) } };
    },
  },
  transitions: {
    'up>down': {
      eyeL: { span: 0.3 },
      eyeR: { span: 0.3 },
      lens: { span: 0.55, ease: 'outBack' },
      s1: { delay: 0.5, span: 0.4, ease: 'out' },
      s2: { delay: 0.55, span: 0.4, ease: 'out' },
      s3: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'down>up': {
      s1: { span: 0.3 },
      s2: { span: 0.3 },
      s3: { span: 0.3 },
      lens: { delay: 0.15, span: 0.6, ease: 'outBack' },
      eyeL: { delay: 0.6, span: 0.4 },
      eyeR: { delay: 0.6, span: 0.4 },
    },
  },
}));

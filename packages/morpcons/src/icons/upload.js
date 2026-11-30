/** @mc-source  Upload: idle → uploading → done — the arrow rises into a spinning ring, then a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'upload',
  title: 'Upload',
  category: 'pointers',
  tier: 'free',
  tags: ['upload', 'import', 'attach', 'cloud', 'progress', 'uploading', 'done'],
  states: ['idle', 'uploading', 'done'],
  revert: { done: 1800 },
  duration: 460,
  parts: {
    tray: { d: 'M 4 15 L 4 18 A 2 2 0 0 0 6 20 L 18 20 A 2 2 0 0 0 20 18 L 20 15' },
    stem: { d: line(12, 14.5, 12, 4), uploading: { draw: 0 }, done: { draw: 0 } },
    head: {
      d: poly([7, 8.5], [12, 3.5], [17, 8.5]),
      origin: [12, 6],
      uploading: { d: poly([9, 8.5], [12, 8.5], [15, 8.5]), opacity: 0, y: 2 },
      done: { d: poly([8, 9], [11, 12], [16.5, 6.5]), opacity: 0 },
    },
    ring: { d: circle(12, 8.5, 5.5), origin: [12, 8.5], draw: 0, uploading: { draw: 0.4 }, done: { draw: 0 } },
    check: { d: poly([7.5, 9], [10.8, 12.2], [16.5, 6]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    uploading: (t) => ({ ring: { rotate: t * 0.45 } }),
  },
  transitions: {
    'idle>uploading': { stem: { span: 0.6 }, head: { span: 0.5 }, ring: { delay: 0.35, span: 0.65 } },
    'uploading>done': { ring: { span: 0.5 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.4 }, stem: { delay: 0.3, span: 0.7 }, head: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

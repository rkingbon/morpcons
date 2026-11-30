/** @mc-source  Download: idle → loading → done */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'download',
  title: 'Download',
  category: 'pointers',
  tier: 'paid',
  tags: ['download', 'save', 'export', 'progress', 'loading', 'done'],
  states: ['idle', 'loading', 'done'],
  revert: { done: 1800 },
  duration: 460,
  parts: {
    tray: { d: 'M 4 15 L 4 18 A 2 2 0 0 0 6 20 L 18 20 A 2 2 0 0 0 20 18 L 20 15' },
    stem: { d: line(12, 13.5, 12, 3), loading: { draw: 0 }, done: { draw: 0 } },
    head: { d: poly([7, 9], [12, 14], [17, 9]), origin: [12, 12], loading: { d: poly([9, 9], [12, 9], [15, 9]), opacity: 0, y: -2 }, done: { d: poly([8, 9], [11, 12], [16.5, 6.5]), opacity: 0 } },
    ring: { d: circle(12, 8.5, 5.5), origin: [12, 8.5], draw: 0, loading: { draw: 0.4 }, done: { draw: 0 } },
    check: { d: poly([7.5, 9], [10.8, 12.2], [16.5, 6]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    loading: (t) => ({ ring: { rotate: t * 0.45 } }),
  },
  transitions: {
    'idle>loading': { stem: { span: 0.6 }, head: { span: 0.5 }, ring: { delay: 0.35, span: 0.65 } },
    'loading>done': { ring: { span: 0.5 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'done>idle': { check: { span: 0.4 }, stem: { delay: 0.3, span: 0.7 }, head: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

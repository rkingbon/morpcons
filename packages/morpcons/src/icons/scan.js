/** @mc-source  Scan: idle → scanning → done — a laser line sweeps between the brackets, then a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'scan',
  title: 'Scan',
  category: 'actions',
  tier: 'paid',
  tags: ['scan', 'qr', 'barcode', 'camera', 'capture', 'scanning', 'done', 'focus'],
  states: ['idle', 'scanning', 'done'],
  revert: { done: 1800 },
  duration: 480,
  parts: {
    tl: { d: 'M 3 7 L 3 5 A 2 2 0 0 1 5 3 L 7 3', scanning: { x: 1, y: 1 } },
    tr: { d: 'M 17 3 L 19 3 A 2 2 0 0 1 21 5 L 21 7', scanning: { x: -1, y: 1 } },
    br: { d: 'M 21 17 L 21 19 A 2 2 0 0 1 19 21 L 17 21', scanning: { x: -1, y: -1 } },
    bl: { d: 'M 7 21 L 5 21 A 2 2 0 0 1 3 19 L 3 17', scanning: { x: 1, y: -1 } },
    laser: { d: line(7, 12, 17, 12), done: { d: line(12, 12, 12, 12), opacity: 0 } },
    check: { d: poly([7.5, 12.3], [10.6, 15.4], [16.5, 9.2]), draw: 0, done: { draw: 1 } },
  },
  loops: {
    scanning: (t) => ({ laser: { y: 4 * Math.sin(t / 260) } }),
  },
  transitions: {
    'scanning>done': {
      laser: { span: 0.45 },
      check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 },
      tl: { ease: 'outBack' }, tr: { ease: 'outBack' }, br: { ease: 'outBack' }, bl: { ease: 'outBack' },
    },
    'done>idle': { check: { span: 0.4 }, laser: { delay: 0.35, span: 0.65, ease: 'outBack' } },
  },
}));

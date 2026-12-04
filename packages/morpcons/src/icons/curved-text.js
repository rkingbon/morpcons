/** @mc-source  Text on Path: straight ↔ curved — the A B C letters lift and tilt onto an arch while the baseline bends into it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, poly } from '../shapes.js';

const open = { closed: false };
const T = 6.5, B = 14; // letter top / bottom

// each letter morphs by moving as a unit around its bottom centre
const move = (cx, dx, dy, rot) => ({ origin: [cx, B], curved: { x: dx, y: dy, rotate: rot } });

export default registerMorpCon(defineMorpCon({
  name: 'curved-text',
  title: 'Text on Path',
  category: 'type',
  tier: 'paid',
  tags: ['text on path', 'curved text', 'arc text', 'typography', 'logo', 'badge'],
  states: ['straight', 'curved'],
  duration: 600,
  parts: {
    aL: { d: poly([3, B], [5.5, T], [8, B]), ...move(5.5, -0.5, 2.5, -14) },
    aBar: { d: poly([4.2, 11.5], [6.8, 11.5]), ...move(5.5, -0.5, 2.5, -14) },
    b: {
      d: blob([[10.8, T, 0], [13, T], [14.6, 8.2], [13, 10.2], [14.6, 12.2], [13, B], [10.8, B, 0]]),
      ...move(12.5, 0, -1, 0),
    },
    c: { d: blob([[20.5, 8], [18, T], [16, 8.5], [16, 11.5], [18, B], [20.5, 12.5]], open), ...move(18.5, 0.5, 2.5, 14) },
    base: {
      d: blob([[3.5, 18], [12, 18], [20.5, 18]], open),
      curved: { d: blob([[3.5, 19.5], [12, 16.5], [20.5, 19.5]], open) },
    },
  },
  timing: {
    aL: { span: 0.85, ease: 'inOut' },
    aBar: { span: 0.85, ease: 'inOut' },
    b: { delay: 0.05, span: 0.85, ease: 'inOut' },
    c: { span: 0.85, ease: 'inOut' },
    base: { span: 0.9 },
  },
}));

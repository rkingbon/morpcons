/** @mc-source  Perspective Grid: flat ↔ perspective — the flat grid tilts back, its lines converging on a vanishing point that appears on the horizon. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon } from '../shapes.js';

// perspective: bottom 2..22 at y 20, top 8..16 at y 10, vanishing point (12, 3.33)
const VP = [12, 10 - 20 / 3];
const lx = (y) => 2 + (20 - y) * 0.6;
const rx = (y) => 22 - (20 - y) * 0.6;
const ROWS = [12.7, 15.9];
const FLAT_ROWS = [4 + 16 / 3, 4 + 32 / 3];

export default registerMorpCon(defineMorpCon({
  name: 'perspective',
  title: 'Perspective Grid',
  category: 'geometry',
  tier: 'paid',
  tags: ['perspective', 'vanishing point', 'grid', '3d', 'depth'],
  states: ['flat', 'perspective'],
  duration: 720,
  parts: {
    frame: { d: polygon([4, 4], [20, 4], [20, 20], [4, 20]), perspective: { d: polygon([8, 10], [16, 10], [22, 20], [2, 20]) } },
    v1: { d: line(4 + 16 / 3, 4, 4 + 16 / 3, 20), perspective: { d: line(8 + 8 / 3, 10, 2 + 20 / 3, 20) } },
    v2: { d: line(4 + 32 / 3, 4, 4 + 32 / 3, 20), perspective: { d: line(8 + 16 / 3, 10, 2 + 40 / 3, 20) } },
    h1: { d: line(4, FLAT_ROWS[0], 20, FLAT_ROWS[0]), perspective: { d: line(lx(ROWS[0]), ROWS[0], rx(ROWS[0]), ROWS[0]) } },
    h2: { d: line(4, FLAT_ROWS[1], 20, FLAT_ROWS[1]), perspective: { d: line(lx(ROWS[1]), ROWS[1], rx(ROWS[1]), ROWS[1]) } },
    vp: { d: circle(...VP, 1.2), fill: 1, origin: VP, opacity: 0, scale: 0, perspective: { opacity: 1, scale: 1 } },
  },
  timing: {
    frame: { span: 0.75, ease: 'inOut' },
    v1: { span: 0.75, ease: 'inOut' },
    v2: { span: 0.75, ease: 'inOut' },
    h1: { span: 0.75, ease: 'inOut' },
    h2: { span: 0.75, ease: 'inOut' },
    vp: { delay: 0.6, span: 0.4, ease: 'outBack' },
  },
  transitions: {
    'perspective>flat': { vp: { delay: 0, span: 0.3, ease: 'in' } },
  },
}));

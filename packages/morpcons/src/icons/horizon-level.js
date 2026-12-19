/** @mc-source  Horizon Level: tilted ↔ level — inside the viewfinder the faint tilted horizon rotates flat onto the side guides and turns solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const C = [12, 12];
const corners = [
  poly([3, 8], [3, 3], [8, 3]),
  poly([16, 3], [21, 3], [21, 8]),
  poly([21, 16], [21, 21], [16, 21]),
  poly([8, 21], [3, 21], [3, 16]),
].join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'horizon-level',
  title: 'Horizon Level',
  category: 'camera',
  tier: 'paid',
  tags: ['horizon', 'level', 'straighten', 'tilt'],
  states: ['tilted', 'level'],
  duration: 620,
  parts: {
    frame: { d: corners },
    guideL: { d: line(4.5, 12, 6, 12) },
    guideR: { d: line(18, 12, 19.5, 12) },
    horizon: { d: line(8, 12, 16, 12), origin: C, rotate: -22, opacity: 0.45, level: { rotate: 0, opacity: 1 } },
  },
  timing: { horizon: { span: 1, ease: 'outBack' } },
  transitions: { 'level>tilted': { horizon: { span: 0.8, ease: 'inOut' } } },
}));

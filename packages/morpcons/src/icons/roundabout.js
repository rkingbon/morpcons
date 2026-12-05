/** @mc-source  Roundabout: idle ↔ exiting — the approach arrow keeps drawing round the island and peels off at the exit. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polar } from '../shapes.js';

const C = [12, 10.5];
const R = 5;
// entry from below, clockwise round the island (bottom → left → top → upper right), then out to the exit
const [ex, ey] = polar(C[0], C[1], R, 315);
const route = `M 12 21 L 12 ${C[1] + R} A ${R} ${R} 0 1 1 ${ex.toFixed(3)} ${ey.toFixed(3)} L 19.5 3`;
const STEM = (21 - C[1] - R) / (21 - C[1] - R + (R * Math.PI * 225) / 180 + Math.hypot(19.5 - ex, 3 - ey));

export default registerMorpCon(defineMorpCon({
  name: 'roundabout',
  title: 'Roundabout',
  category: 'maps',
  tier: 'paid',
  tags: ['roundabout', 'rotary', 'circle', 'exit', 'navigate'],
  states: ['idle', 'exiting'],
  duration: 680,
  parts: {
    island: { d: circle(C[0], C[1], 1.8), fill: 1 },
    route: { d: route, draw: STEM, exiting: { draw: 1 } },
    entryHead: { d: poly([9, 19], [12, 16], [15, 19]), origin: [12, 16], exiting: { opacity: 0, scale: 0.5 } },
    exitHead: { d: poly([15, 3], [19.5, 3], [19.5, 7.5]), origin: [19.5, 3], opacity: 0, scale: 0.5, exiting: { opacity: 1, scale: 1 } },
  },
  transitions: {
    'idle>exiting': {
      entryHead: { span: 0.2 },
      route: { delay: 0.1, span: 0.75, ease: 'inOut' },
      exitHead: { delay: 0.75, span: 0.25, ease: 'outBack' },
    },
    'exiting>idle': {
      exitHead: { span: 0.2 },
      route: { delay: 0.1, span: 0.7, ease: 'inOut' },
      entryHead: { delay: 0.7, span: 0.3, ease: 'outBack' },
    },
  },
}));

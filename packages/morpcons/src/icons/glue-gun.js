/** @mc-source  Glue Gun: idle ↔ dispensing — the trigger squeezes, the glue stick feeds in and a drop of glue swells from the nozzle. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polygon, rect } from '../shapes.js';

const NOZ = [4, 10];
const drop = (cx, cy) =>
  `M ${cx} ${cy - 1.8} C ${cx + 0.5} ${cy - 0.9} ${cx + 1.3} ${cy - 0.2} ${cx + 1.3} ${cy + 0.6} A 1.3 1.3 0 0 1 ${cx - 1.3} ${cy + 0.6} C ${cx - 1.3} ${cy - 0.2} ${cx - 0.5} ${cy - 0.9} ${cx} ${cy - 1.8} Z`;

export default registerMorpCon(defineMorpCon({
  name: 'glue-gun',
  title: 'Glue Gun',
  category: 'workshop',
  tier: 'paid',
  tags: ['glue', 'glue gun', 'craft', 'diy', 'hot glue'],
  states: ['idle', 'dispensing'],
  duration: 520,
  parts: {
    barrel: { d: rect(7, 5, 11, 5, 2) },
    nozzle: { d: polygon([7, 6.5], [4, 7.5], [4, 7.5], [7, 8.5]) },
    stick: { d: line(18, 7.5, 21, 7.5), dispensing: { x: -0.8 } },
    grip: { d: poly([12.5, 10], [13.5, 19], [17.5, 19], [16.5, 10]) },
    trigger: { d: poly([11, 10], [9.5, 11.5], [10.5, 14]), dispensing: { d: poly([11, 10], [10.6, 11.5], [11.6, 13.6]) } },
    drop: { d: drop(4.3, 11.2), origin: [4.3, 9.5], fill: 1, opacity: 0, scale: 0.15, dispensing: { opacity: 1, scale: 1 } },
  },
  loops: {
    dispensing: (t) => ({ drop: { scale: 1 + 0.08 * Math.sin(t / 160) } }),
  },
  transitions: {
    'idle>dispensing': {
      trigger: { span: 0.35 },
      stick: { span: 0.5 },
      drop: { delay: 0.3, span: 0.7, ease: 'outBack' },
    },
    'dispensing>idle': { drop: { span: 0.35 }, trigger: { delay: 0.2, span: 0.5, ease: 'outBack' }, stick: { delay: 0.2, span: 0.5 } },
  },
}));

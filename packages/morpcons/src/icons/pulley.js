/** @mc-source  Pulley: idle ↔ lifting — the hand pulls the left rope down, the wheel turns and the weight rises. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'pulley',
  title: 'Pulley',
  category: 'lab',
  tier: 'paid',
  tags: ['pulley', 'lift', 'mechanics', 'rope', 'physics'],
  states: ['idle', 'lifting'],
  duration: 580,
  parts: {
    ceiling: { d: line(6, 3, 18, 3) },
    mount: { d: line(12, 3, 12, 4.5) },
    wheel: { d: circle(12, 8.5, 4) },
    axle: { d: circle(12, 8.5, 0.6), fill: 1 },
    ropeL: { d: line(8, 8.5, 8, 15.5), lifting: { d: line(8, 8.5, 8, 18) } },
    grip: { d: line(6, 15.5, 10, 15.5), lifting: { d: line(6, 18, 10, 18) } },
    ropeR: { d: line(16, 8.5, 16, 17.5), lifting: { d: line(16, 8.5, 16, 15) } },
    weight: { d: rect(13.5, 17.5, 5, 4, 1), lifting: { d: rect(13.5, 15, 5, 4, 1) } },
  },
  transitions: {
    'idle>lifting': {
      ropeL: { span: 0.9, ease: 'outBack' },
      grip: { span: 0.9, ease: 'outBack' },
      weight: { span: 0.9, ease: 'outBack' },
      ropeR: { span: 0.9, ease: 'outBack' },
    },
    'lifting>idle': {
      ropeL: { span: 0.9 },
      grip: { span: 0.9 },
      weight: { span: 0.9 },
      ropeR: { span: 0.9 },
    },
  },
}));

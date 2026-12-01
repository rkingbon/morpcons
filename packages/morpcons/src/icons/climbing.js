/** @mc-source  Climbing: idle ↔ reaching — the climber pushes up and one hand reaches from its hold to the next one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const dot = (x, y) => circle(x, y, 0.9);

export default registerMorpCon(defineMorpCon({
  name: 'climbing',
  title: 'Climbing',
  category: 'fitness',
  tier: 'paid',
  tags: ['climbing', 'bouldering', 'wall', 'holds', 'sport'],
  states: ['idle', 'reaching'],
  duration: 600,
  parts: {
    head: { d: circle(11.5, 9, 2), reaching: { d: circle(11.5, 7.8, 2) } },
    torso: { d: line(12, 12, 12, 16.5), reaching: { d: line(12, 11, 12.3, 15.5) } },
    armL: { d: poly([12, 12.5], [8, 12], [6.5, 8]), reaching: { d: poly([12, 11.5], [8, 11.5], [6.5, 8]) } },
    armR: { d: poly([12, 12.5], [16, 12.5], [17.5, 9.5]), reaching: { d: poly([12.3, 11.5], [15.5, 8.5], [17, 4]) } },
    legL: { d: poly([12, 16.5], [8.5, 17], [7.5, 20.5]), reaching: { d: poly([12.3, 15.5], [8.5, 16.5], [7.5, 20.5]) } },
    legR: { d: poly([12, 16.5], [15.5, 18], [16, 21]), reaching: { d: poly([12.3, 15.5], [15.5, 16.5], [16, 19.5]) } },
    hold: { d: dot(17, 4), fill: 1, origin: [17, 4], scale: 1, reaching: { scale: 1 } },
  },
  transitions: {
    'idle>reaching': {
      head: { span: 0.6 }, torso: { span: 0.6 }, armL: { span: 0.6 }, legL: { span: 0.6 }, legR: { span: 0.6 },
      armR: { delay: 0.2, span: 0.8, ease: 'outBack' },
      hold: { delay: 0.75, span: 0.25, pop: 0.6 },
    },
    'reaching>idle': {
      armR: { span: 0.7 },
      head: { delay: 0.3, span: 0.7 }, torso: { delay: 0.3, span: 0.7 }, armL: { delay: 0.3, span: 0.7 },
      legL: { delay: 0.3, span: 0.7 }, legR: { delay: 0.3, span: 0.7 },
    },
  },
}));

/** @mc-source  Waiting Room: waiting ↔ admitted — the door swings in on its hinge and the waiting person steps into the doorway. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const body = (x0, x1) => `M ${x0} 21 L ${x0} 17 A ${(x1 - x0) / 2} ${(x1 - x0) / 2} 0 0 1 ${x1} 17 L ${x1} 21`;

export default registerMorpCon(defineMorpCon({
  name: 'lobby',
  title: 'Waiting Room',
  category: 'messaging',
  tier: 'paid',
  tags: ['waiting room', 'lobby', 'admit', 'meeting', 'join', 'host'],
  states: ['waiting', 'admitted'],
  duration: 640,
  parts: {
    frame: { d: poly([9.5, 21], [9.5, 3], [21.5, 3], [21.5, 21]) },
    door: { d: polygon([9.5, 3], [21.5, 3], [21.5, 21], [9.5, 21]), admitted: { d: polygon([9.5, 3], [11.5, 5], [11.5, 19.5], [9.5, 21]) } },
    knob: { d: circle(18.5, 12.5, 0.9), fill: 1, admitted: { d: circle(11, 12.5, 0.5), opacity: 0 } },
    head: { d: circle(4.25, 9.5, 2.1), admitted: { d: circle(16.75, 9.5, 2.1) } },
    body: { d: body(2, 6.5), admitted: { d: body(14.5, 19) } },
  },
  transitions: {
    'waiting>admitted': {
      knob: { span: 0.35 },
      door: { span: 0.55, ease: 'out' },
      head: { delay: 0.3, span: 0.7, ease: 'inOut', hop: 1.2 },
      body: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
    'admitted>waiting': {
      head: { span: 0.6 },
      body: { span: 0.6 },
      door: { delay: 0.45, span: 0.55, ease: 'inOut' },
      knob: { delay: 0.75, span: 0.25 },
    },
  },
}));

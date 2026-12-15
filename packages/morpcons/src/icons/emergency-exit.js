/** @mc-source  Emergency Exit: closed ↔ open — the door swings in on its hinge and the running figure dashes through the frame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, polygon } from '../shapes.js';

const run = { open: { x: 9.5 } };

export default registerMorpCon(defineMorpCon({
  name: 'emergency-exit',
  title: 'Emergency Exit',
  category: 'alerts',
  tier: 'paid',
  tags: ['emergency exit', 'exit', 'evacuation', 'fire exit', 'escape', 'safety'],
  states: ['closed', 'open'],
  duration: 720,
  parts: {
    frame: { d: poly([10, 21], [10, 3], [21, 3], [21, 21]) },
    door: { d: polygon([12, 5], [19, 5], [19, 21], [12, 21]), open: { d: polygon([18.8, 6.5], [20, 5], [20, 21], [18.8, 19.5]) } },
    knob: { d: circle(14.2, 13, 0.2), open: { d: circle(19.4, 13, 0.2) } },
    head: { d: circle(6.2, 5.6, 1.4), ...run },
    body: { d: poly([5.8, 8.3], [4.6, 13.2]), ...run },
    arms: { d: poly([2.4, 10.6], [4.4, 9], [6.2, 9.4], [8.2, 11.4]), ...run, open: { x: 9.5, d: poly([2.8, 11.2], [4.6, 9.2], [6.2, 9.4], [7.6, 11.8]) } },
    legs: { d: poly([2, 17], [3.2, 15.8], [4.6, 13.2], [7, 15.8], [6.4, 20]), ...run, open: { x: 9.5, d: poly([2.4, 18.6], [3, 16.4], [4.6, 13.2], [6.8, 15.2], [7.6, 19.6]) } },
  },
  timing: {
    door: { span: 0.55, ease: 'inOut' },
    knob: { span: 0.55, ease: 'inOut' },
    head: { delay: 0.2, span: 0.75, ease: 'inOut' },
    body: { delay: 0.2, span: 0.75, ease: 'inOut' },
    arms: { delay: 0.2, span: 0.75, ease: 'inOut' },
    legs: { delay: 0.2, span: 0.75, ease: 'inOut' },
  },
  transitions: {
    'open>closed': {
      head: { delay: 0, span: 0.7 }, body: { delay: 0, span: 0.7 }, arms: { delay: 0, span: 0.7 }, legs: { delay: 0, span: 0.7 },
      door: { delay: 0.4, span: 0.6 }, knob: { delay: 0.4, span: 0.6 },
    },
  },
}));

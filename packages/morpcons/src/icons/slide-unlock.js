/** @mc-source  Slide to Unlock: idle ↔ slid — the knob runs along the pill track, the chevron hint fades and a check cuts into the knob at the far end. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'slide-unlock',
  title: 'Slide to Unlock',
  category: 'cursors',
  tier: 'paid',
  tags: ['slide to unlock', 'slider', 'swipe', 'confirm', 'unlock', 'track'],
  states: ['idle', 'slid'],
  duration: 560,
  parts: {
    track: { d: rect(3, 7, 18, 10, 5) },
    cut: { role: 'mask', d: poly([14.7, 12], [15.8, 13.1], [17.6, 10.9]), maskWidth: 0.6, draw: 0, slid: { draw: 1 } },
    knob: { d: circle(8, 12, 2.75), fill: 1, mask: 'cut', slid: { d: circle(16, 12, 2.75) } },
    hint: { d: poly([13.5, 10], [15.5, 12], [13.5, 14]), slid: { x: 2, opacity: 0 } },
  },
  transitions: {
    'idle>slid': {
      hint: { span: 0.4 },
      knob: { span: 0.75, ease: 'inOut', pop: 0.1 },
      cut: { delay: 0.65, span: 0.35, ease: 'out' },
    },
    'slid>idle': {
      cut: { span: 0.3 },
      knob: { delay: 0.2, span: 0.8, ease: 'inOut' },
      hint: { delay: 0.6, span: 0.4 },
    },
  },
}));

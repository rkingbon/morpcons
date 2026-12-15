/** @mc-source  Autopilot: off ↔ on — the ring around the A opens into a circular arrow that keeps spinning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, line, poly } from '../shapes.js';

const R = 9;
const END = 300; // arc end angle when on (arrow tip)

export default registerMorpCon(defineMorpCon({
  name: 'autopilot',
  title: 'Autopilot',
  category: 'ai',
  tier: 'paid',
  tags: ['autopilot', 'auto mode', 'automatic', 'hands free', 'ai', 'mode'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    ring: { d: arc(12, 12, R, -60, 300), on: { d: arc(12, 12, R, -20, END) } },
    tip: { d: arcHead(12, 12, R, END, 3), origin: [12, 12], opacity: 0, scale: 0.6, on: { opacity: 1, scale: 1 } },
    a: { d: poly([7.8, 16.5], [12, 6.8], [16.2, 16.5]) },
    bar: { d: line(9.6, 13.2, 14.4, 13.2) },
  },
  loops: {
    on: (t) => ({ ring: { rotate: t * 0.12 }, tip: { rotate: t * 0.12 } }),
  },
  timing: {
    ring: { span: 0.6, ease: 'out' },
    tip: { delay: 0.35, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'off>on': { a: { delay: 0.2, span: 0.6, pop: 0.12 } },
    'on>off': { tip: { delay: 0, span: 0.35 }, ring: { delay: 0.2, span: 0.8 } },
  },
}));

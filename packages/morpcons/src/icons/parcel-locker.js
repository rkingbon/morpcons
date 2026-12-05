/** @mc-source  Parcel Locker: closed ↔ open — the bottom-right locker door swings out on its right hinge and a box slides forward to peek out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const knob = (x, y) => line(x, y - 1, x, y + 1);

export default registerMorpCon(defineMorpCon({
  name: 'parcel-locker',
  title: 'Parcel Locker',
  category: 'shipping',
  tier: 'paid',
  tags: ['locker', 'parcel locker', 'pickup', 'self service', 'secure'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    frame: { d: rect(3.5, 3, 15.5, 18, 2) },
    split: { d: line(11.25, 3, 11.25, 21) },
    shelf: { d: line(3.5, 12, 19, 12) },
    k1: { d: knob(9, 7.5) },
    k2: { d: knob(13.5, 7.5) },
    k3: { d: knob(9, 16.5) },
    box: { d: rect(13.5, 16, 4, 5, 0.6), opacity: 0, x: -1.5, open: { opacity: 1, x: 0 } },
    door: {
      d: polygon([19, 12], [11.25, 12], [11.25, 21], [19, 21]),
      open: { d: polygon([19, 12], [22, 10.5], [22, 22], [19, 21]) },
    },
    k4: { d: knob(13.5, 16.5), open: { d: knob(20.5, 16.5), opacity: 0 } },
  },
  transitions: {
    'closed>open': {
      door: { span: 0.75, ease: 'outBack' }, k4: { span: 0.5 },
      box: { delay: 0.5, span: 0.5, ease: 'out' },
    },
    'open>closed': {
      box: { span: 0.4 },
      door: { delay: 0.2, span: 0.7, ease: 'in' }, k4: { delay: 0.5, span: 0.4 },
      frame: { delay: 0.9, span: 0.1, shake: 0.3 },
    },
  },
}));

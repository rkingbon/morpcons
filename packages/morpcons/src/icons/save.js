/** @mc-source  Save: idle → saving → saved — the label and shutter retract into a spinner, then a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'save',
  title: 'Save',
  category: 'documents',
  tier: 'paid',
  tags: ['save', 'floppy', 'disk', 'store', 'saving', 'saved', 'done'],
  states: ['idle', 'saving', 'saved'],
  revert: { saved: 1800 },
  duration: 480,
  parts: {
    body: { d: 'M 5 3 L 15.5 3 L 21 8.5 L 21 19 A 2 2 0 0 1 19 21 L 5 21 A 2 2 0 0 1 3 19 L 3 5 A 2 2 0 0 1 5 3 Z' },
    label: { d: 'M 17 21 L 17 15 A 1 1 0 0 0 16 14 L 8 14 A 1 1 0 0 0 7 15 L 7 21', saving: { draw: 0 }, saved: { draw: 0 } },
    shutter: { d: 'M 7 3 L 7 7 A 1 1 0 0 0 8 8 L 14 8', saving: { draw: 0 }, saved: { draw: 0 } },
    ring: { d: circle(12, 12, 4.5), draw: 0, saving: { draw: 0.35 }, saved: { draw: 0 } },
    check: { d: poly([8, 12.2], [10.9, 15.1], [16.2, 9.6]), draw: 0, saved: { draw: 1 } },
  },
  loops: {
    saving: (t) => ({ ring: { rotate: t * 0.45 } }),
  },
  transitions: {
    'idle>saving': { label: { span: 0.5 }, shutter: { delay: 0.1, span: 0.45 }, ring: { delay: 0.35, span: 0.65 } },
    'saving>saved': { ring: { span: 0.5 }, body: { pop: 0.05 }, check: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.15 } },
    'saved>idle': { check: { span: 0.4 }, label: { delay: 0.3, span: 0.6 }, shutter: { delay: 0.4, span: 0.6 } },
    'saved>saving': { check: { span: 0.4 }, ring: { delay: 0.3, span: 0.7 } },
  },
}));

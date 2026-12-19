/** @mc-source  Reschedule: original ↔ moved — the event block slides under a short arrow to a later day, leaving a faint outline of its old slot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const block = (x) => rect(x, 14.5, 5.5, 4.5, 1.2);

export default registerMorpCon(defineMorpCon({
  name: 'reschedule',
  title: 'Reschedule',
  category: 'time',
  tier: 'paid',
  tags: ['reschedule', 'move event', 'postpone', 'change date', 'delay'],
  states: ['original', 'moved'],
  duration: 640,
  parts: {
    page: { d: rect(3, 4, 18, 17, 2.5) },
    header: { d: line(3, 9, 21, 9) },
    ringL: { d: line(8, 2, 8, 6) },
    ringR: { d: line(16, 2, 16, 6) },
    arrow: { d: `${line(7.5, 12, 16, 12)} ${poly([14.6, 10.6], [16, 12], [14.6, 13.4])}` },
    ghost: { d: block(5.5), opacity: 0, moved: { opacity: 0.35 } },
    event: { d: block(5.5), fill: 1, moved: { d: block(13) } },
  },
  timing: {
    event: { span: 0.8, ease: 'inOut' },
    ghost: { delay: 0.5, span: 0.5 },
  },
  transitions: {
    'original>moved': { arrow: { span: 0.5, pop: 0.12 } },
    'moved>original': { ghost: { delay: 0, span: 0.4 } },
  },
}));

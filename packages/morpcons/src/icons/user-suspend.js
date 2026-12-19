/** @mc-source  Suspend User: active ↔ suspended — a pause badge drops onto the person's corner as the figure greys out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const B = [18, 17];
const BARS = `${line(16, 14, 16, 20)} ${line(20, 14, 20, 20)}`;
const drop = { origin: B, y: -6, opacity: 0, suspended: { y: 0, opacity: 1 } };
const grey = { suspended: { opacity: 0.45 } };

export default registerMorpCon(defineMorpCon({
  name: 'user-suspend',
  title: 'Suspend User',
  category: 'people',
  tier: 'paid',
  tags: ['suspend', 'deactivate', 'pause account', 'disable user', 'ban temporary', 'inactive'],
  states: ['active', 'suspended'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: BARS, maskWidth: 2.8, ...drop },
    head: { d: circle(9, 7, 4), mask: 'm', ...grey },
    body: { d: 'M 2 21 L 2 19 A 4 4 0 0 1 6 15 L 12 15 A 4 4 0 0 1 16 19 L 16 21', mask: 'm', ...grey },
    bars: { d: BARS, ...drop },
  },
  timing: {
    m: { span: 0.7, ease: 'outBack' },
    bars: { span: 0.7, ease: 'outBack' },
    head: { delay: 0.35, span: 0.65 },
    body: { delay: 0.35, span: 0.65 },
  },
  transitions: {
    'suspended>active': {
      head: { delay: 0, span: 0.5 }, body: { delay: 0, span: 0.5 },
      m: { delay: 0.2, span: 0.6, ease: 'in' }, bars: { delay: 0.2, span: 0.6, ease: 'in' },
    },
  },
}));

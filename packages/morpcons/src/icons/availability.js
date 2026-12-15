/** @mc-source  Availability: free ↔ busy — slots in the schedule grid fill solid one after another, leaving gaps of free time. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const X = [3, 9.5, 16];
const Y = [4.5, 13.5];
const slot = (c, r, busy) => ({ d: rect(X[c], Y[r], 5, 6, 1.5), origin: [X[c] + 2.5, Y[r] + 3], ...(busy ? { busy: { fill: 1 } } : {}) });

export default registerMorpCon(defineMorpCon({
  name: 'availability',
  title: 'Availability',
  category: 'time',
  tier: 'paid',
  tags: ['availability', 'free busy', 'open slots', 'schedule', 'booking'],
  states: ['free', 'busy'],
  duration: 640,
  parts: {
    s1: slot(0, 0, true),
    s2: slot(1, 0, true),
    s3: slot(2, 0, false),
    s4: slot(0, 1, false),
    s5: slot(1, 1, true),
    s6: slot(2, 1, true),
  },
  timing: {
    s1: { span: 0.45, pop: 0.12 },
    s2: { delay: 0.18, span: 0.45, pop: 0.12 },
    s5: { delay: 0.36, span: 0.45, pop: 0.12 },
    s6: { delay: 0.54, span: 0.46, pop: 0.12 },
  },
  transitions: {
    'busy>free': { s1: { delay: 0, span: 0.6, pop: 0 }, s2: { delay: 0, span: 0.6, pop: 0 }, s5: { delay: 0, span: 0.6, pop: 0 }, s6: { delay: 0, span: 0.6, pop: 0 } },
  },
}));

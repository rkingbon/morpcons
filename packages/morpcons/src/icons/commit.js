/** @mc-source  Commit: idle ↔ committed — the ring fills with a pop and the history line steps out to the right. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'commit',
  title: 'Commit',
  category: 'developer',
  tier: 'free',
  tags: ['commit', 'git', 'save', 'change', 'history', 'version'],
  states: ['idle', 'committed'],
  duration: 480,
  parts: {
    before: { d: line(2.5, 12, 8, 12) },
    ring: { d: circle(12, 12, 4), origin: [12, 12], committed: { fill: 1 } },
    after: { d: line(16, 12, 18.5, 12), committed: { d: line(16, 12, 21.5, 12) } },
  },
  transitions: {
    'idle>committed': { ring: { span: 0.6, pop: 0.18, ease: 'out' }, after: { delay: 0.35, span: 0.65, ease: 'outBack' } },
    'committed>idle': { after: { span: 0.5 }, ring: { delay: 0.2, span: 0.8 } },
  },
}));

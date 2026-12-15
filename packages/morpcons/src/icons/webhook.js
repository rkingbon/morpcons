/** @mc-source  Webhook: idle ↔ fired — the tail ring fills, a pulse runs along the hook and bursts at the tip. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, polar } from '../shapes.js';

// Hook: down from the tail ring, round the bend, up to the arrow tip.
const hook = 'M 7.5 8 L 7.5 14 A 5 5 0 0 0 17.5 14 L 17.5 8';
// Same curve drawn from the tip back to the tail, so one copy can retract while the other grows.
const hookBack = 'M 17.5 8 L 17.5 14 A 5 5 0 0 1 7.5 14 L 7.5 8';

const burst = {};
[-150, -90, -30].forEach((a, i) => {
  const [x1, y1] = polar(17.5, 6.5, 2.5, a);
  const [x2, y2] = polar(17.5, 6.5, 3, a);
  const [x3, y3] = polar(17.5, 6.5, 3.8, a);
  const [x4, y4] = polar(17.5, 6.5, 5.3, a);
  burst[`b${i}`] = { d: line(x1, y1, x2, y2), opacity: 0, fired: { d: line(x3, y3, x4, y4) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'webhook',
  title: 'Webhook',
  category: 'developer',
  tier: 'paid',
  tags: ['webhook', 'callback', 'event', 'hook', 'trigger', 'http'],
  states: ['idle', 'fired'],
  revert: { fired: 1600 },
  duration: 600,
  parts: {
    tail: { d: circle(7.5, 5, 2.2), origin: [7.5, 5], fired: { fill: 1 } },
    // old copy retracts toward the tip while the new copy grows from the tail: the gap between them runs along the hook
    hookOld: { d: hookBack, fired: { draw: 0 } },
    hookNew: { d: hook, draw: 0, fired: { draw: 1 } },
    head: { d: poly([15, 10.5], [17.5, 8], [20, 10.5]), origin: [17.5, 9] },
    ...burst,
  },
  transitions: {
    'idle>fired': {
      tail: { span: 0.3, pop: 0.25 },
      hookOld: { delay: 0.05, span: 0.55, ease: 'linear' },
      hookNew: { delay: 0.17, span: 0.55, ease: 'linear' },
      head: { delay: 0.6, span: 0.4, pop: 0.25 },
      ...Object.fromEntries(Object.keys(burst).map((k) => [k, { delay: 0.6, span: 0.4, flash: 1, ease: 'out' }])),
    },
    'fired>idle': { tail: { span: 0.5 }, hookOld: { span: 0.01 }, hookNew: { span: 0.01 } },
  },
}));

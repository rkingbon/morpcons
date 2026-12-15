/** @mc-source  Mark Done: idle ↔ done — a bold check draws across the envelope as it fades and slides down out of the way. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const away = { done: { y: 2.5, opacity: 0.3 } };

export default registerMorpCon(defineMorpCon({
  name: 'mail-done',
  title: 'Mark Done',
  category: 'inbox',
  tier: 'paid',
  tags: ['done', 'mark done', 'complete', 'processed', 'email', 'archive'],
  states: ['idle', 'done'],
  duration: 600,
  parts: {
    body: { d: rect(2, 4, 20, 16, 2), ...away },
    flap: { d: poly([2, 7], [12, 13], [22, 7]), ...away },
    check: { d: poly([6, 12.5], [10, 16.5], [18.5, 7.5]), draw: 0, done: { draw: 1 } },
  },
  transitions: {
    'idle>done': {
      check: { span: 0.55, ease: 'out' },
      body: { delay: 0.35, span: 0.65, ease: 'inOut' },
      flap: { delay: 0.35, span: 0.65, ease: 'inOut' },
    },
    'done>idle': {
      check: { span: 0.45 },
      body: { delay: 0.2, span: 0.8, ease: 'outBack' },
      flap: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
  },
}));

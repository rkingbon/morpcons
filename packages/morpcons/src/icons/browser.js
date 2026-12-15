/** @mc-source  Browser: idle ↔ loading — the page lines retract while a ring spins on the page, then they draw back in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'browser',
  title: 'Browser',
  category: 'networks',
  tier: 'free',
  tags: ['browser', 'web', 'window', 'page', 'internet', 'tab'],
  states: ['idle', 'loading'],
  duration: 520,
  parts: {
    frame: { d: rect(2, 3, 20, 18, 2.5) },
    strip: { d: line(2, 8.5, 22, 8.5) },
    dot1: { d: circle(5.5, 5.75, 0.6), fill: 1 },
    dot2: { d: circle(8.5, 5.75, 0.6), fill: 1 },
    l1: { d: line(6, 13, 18, 13), loading: { draw: 0 } },
    l2: { d: line(6, 17, 13, 17), loading: { draw: 0 } },
    ring: { d: arc(12, 15, 3, 0, 270), origin: [12, 15], draw: 0, opacity: 0, loading: { draw: 1, opacity: 1 } },
  },
  loops: { loading: (t) => ({ ring: { rotate: t * 0.4 } }) },
  transitions: {
    'idle>loading': {
      l1: { span: 0.45, ease: 'in' }, l2: { span: 0.4, ease: 'in' },
      ring: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'loading>idle': {
      ring: { span: 0.4 },
      l1: { delay: 0.3, span: 0.5, ease: 'out' }, l2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
  },
}));

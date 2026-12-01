/** @mc-source  Test Result: pending → negative → positive — the control line appears in the window, then the test line fades in for positive. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'test-strip',
  title: 'Test Result',
  category: 'health',
  tier: 'paid',
  tags: ['test', 'rapid', 'covid', 'result', 'strip'],
  states: ['pending', 'negative', 'positive'],
  duration: 520,
  parts: {
    body: { d: rect(6.5, 2, 11, 20, 3) },
    window: { d: rect(9, 5, 6, 9, 1.5) },
    c: { d: line(10.5, 7.75, 13.5, 7.75), draw: 0, negative: { draw: 1 }, positive: { draw: 1 } },
    t: { d: line(10.5, 11.25, 13.5, 11.25), draw: 0, opacity: 0, positive: { draw: 1, opacity: 1 } },
    well: { d: circle(12, 18, 1.6), origin: [12, 18] },
  },
  loops: {
    pending: (t) => ({ well: { scale: 1 + 0.12 * (0.5 - 0.5 * Math.cos((t / 1200) * Math.PI * 2)) } }),
  },
  transitions: {
    'pending>negative': { c: { delay: 0.15, span: 0.6, ease: 'out' } },
    'negative>positive': { t: { span: 0.9, ease: 'inOut' }, window: { delay: 0.7, span: 0.3, pop: 0.06 } },
    'positive>pending': { c: { span: 0.5 }, t: { span: 0.5 } },
  },
}));

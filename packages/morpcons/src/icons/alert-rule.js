/** @mc-source  Alert Rule: idle ↔ triggered — the lightning bolt strikes down onto the bell's shoulder and the bell shakes. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const BOLT = polygon([19.5, 2.5], [15.8, 8.2], [18.4, 8.2], [16.6, 12.6], [21.2, 6.4], [18.6, 6.4]);
const swing = { origin: [10, 5] };
const strike = { origin: [17, 12], x: 1, y: -2.5, scale: 0.6, triggered: { x: 0, y: 0, scale: 1 } };
const ray = (x1, y1, x2, y2) => ({ d: line(x1, y1, x2, y2), draw: 0, opacity: 0, triggered: { draw: 1, opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'alert-rule',
  title: 'Alert Rule',
  category: 'alerts',
  tier: 'paid',
  tags: ['alert rule', 'trigger', 'automation', 'condition', 'monitoring', 'notify'],
  states: ['idle', 'triggered'],
  duration: 680,
  parts: {
    m: { role: 'mask', d: BOLT, fill: 1, maskWidth: 2.4, ...strike },
    bell: { d: 'M 4 16.5 L 4 11.5 A 6 6 0 0 1 16 11.5 L 16 16.5 L 17.5 18 L 2.5 18 Z', ...swing, mask: 'm' },
    clapper: { d: 'M 8.2 21 A 2 2 0 0 0 11.8 21', ...swing },
    bolt: { d: BOLT, ...strike, triggered: { x: 0, y: 0, scale: 1, fill: 1 } },
    r1: ray(2.5, 8, 1.5, 6.5),
    r2: ray(5, 4.5, 4, 2.8),
  },
  timing: {
    m: { span: 0.35, ease: 'in' },
    bolt: { span: 0.35, ease: 'in' },
    bell: { delay: 0.3, span: 0.7 },
    clapper: { delay: 0.3, span: 0.7 },
    r1: { delay: 0.45, span: 0.45, ease: 'out' },
    r2: { delay: 0.5, span: 0.45, ease: 'out' },
  },
  transitions: {
    'idle>triggered': { bell: { delay: 0.3, span: 0.7, wiggle: 10 }, clapper: { delay: 0.3, span: 0.7, wiggle: 14 } },
    'triggered>idle': { m: { delay: 0, span: 0.6, ease: 'inOut' }, bolt: { delay: 0, span: 0.6, ease: 'inOut' }, r1: { delay: 0, span: 0.3 }, r2: { delay: 0, span: 0.3 } },
  },
}));

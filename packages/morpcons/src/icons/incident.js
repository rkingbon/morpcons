/** @mc-source  Incident: open ↔ resolved — the flame inside the warning circle shrinks out and a check draws in its place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const FLAME = 'M 12 6.5 C 14.6 9 16 11 16 13.6 C 16 15.9 14.2 17.5 12 17.5 C 9.8 17.5 8 15.9 8 13.6 C 8 12 8.8 10.8 9.8 9.9 C 10 11.4 10.7 12.2 11.6 12.4 C 11.3 10.4 11.4 8.4 12 6.5 Z';

export default registerMorpCon(defineMorpCon({
  name: 'incident',
  title: 'Incident',
  category: 'alerts',
  tier: 'paid',
  tags: ['incident', 'outage', 'on call', 'issue', 'resolved', 'postmortem'],
  states: ['open', 'resolved'],
  duration: 640,
  parts: {
    ring: { d: circle(12, 12, 9.5) },
    flame: { d: FLAME, origin: [12, 17.5], resolved: { scale: 0, opacity: 0 } },
    check: { d: poly([7.8, 12.3], [10.8, 15.3], [16.3, 9.3]), draw: 0, opacity: 0, resolved: { draw: 1, opacity: 1 } },
  },
  loops: { open: (t) => ({ flame: { scale: 1 + Math.sin(t / 180) * 0.05 } }) },
  timing: {
    flame: { span: 0.5, ease: 'in' },
    check: { delay: 0.4, span: 0.6, ease: 'out' },
  },
  transitions: {
    'open>resolved': { ring: { pop: -0.08 } },
    'resolved>open': { check: { delay: 0, span: 0.4, ease: 'in' }, flame: { delay: 0.3, span: 0.7, ease: 'outBack' } },
  },
}));

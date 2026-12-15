/** @mc-source  Gateway: closed ↔ open — the bar retracts into the pillar and an arrow passes through the arch. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'gateway',
  title: 'Gateway',
  category: 'networks',
  tier: 'paid',
  tags: ['gateway', 'api gateway', 'entry', 'ingress', 'access', 'portal'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    arch: { d: 'M 4 21 L 4 11 A 8 8 0 0 1 20 11 L 20 21' },
    bar: { d: line(4, 14, 20, 14), open: { draw: 0 } },
    shaft: { d: line(7.5, 14, 16.5, 14), opacity: 0, x: -5, open: { opacity: 1, x: 0 } },
    tip: { d: poly([13, 10.5], [16.5, 14], [13, 17.5]), opacity: 0, x: -5, open: { opacity: 1, x: 0 } },
  },
  transitions: {
    'closed>open': {
      bar: { span: 0.45, ease: 'in' },
      shaft: { delay: 0.35, span: 0.65, ease: 'out' },
      tip: { delay: 0.35, span: 0.65, ease: 'out' },
    },
    'open>closed': {
      shaft: { span: 0.4, ease: 'in' }, tip: { span: 0.4, ease: 'in' },
      bar: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));

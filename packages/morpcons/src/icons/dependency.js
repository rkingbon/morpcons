/** @mc-source  Dependencies: resolving ↔ installed — the package links draw in from the root and each dependency fills in turn. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const pulse = (t, phase) => ({ opacity: 0.6 + 0.4 * Math.cos(((t / 1000) - phase) * Math.PI * 2) });

export default registerMorpCon(defineMorpCon({
  name: 'dependency',
  title: 'Dependencies',
  category: 'developer',
  tier: 'paid',
  tags: ['dependency', 'package', 'npm', 'modules', 'install', 'library'],
  states: ['resolving', 'installed'],
  duration: 620,
  parts: {
    root: { d: rect(9, 2.5, 6, 6, 1.5), origin: [12, 5.5] },
    left: { d: rect(3.5, 15.5, 6, 6, 1.5), origin: [6.5, 18.5], installed: { fill: 1 } },
    right: { d: rect(14.5, 15.5, 6, 6, 1.5), origin: [17.5, 18.5], installed: { fill: 1 } },
    linkL: { d: 'M 12 8.5 L 12 12 L 6.5 12 L 6.5 15.5', draw: 0, installed: { draw: 1 } },
    linkR: { d: 'M 12 8.5 L 12 12 L 17.5 12 L 17.5 15.5', draw: 0, installed: { draw: 1 } },
  },
  loops: {
    resolving: (t) => ({ root: pulse(t, 0), left: pulse(t, 0.25), right: pulse(t, 0.5) }),
  },
  transitions: {
    'resolving>installed': {
      root: { span: 0.35, pop: 0.1 },
      linkL: { delay: 0.15, span: 0.5, ease: 'linear' }, linkR: { delay: 0.15, span: 0.5, ease: 'linear' },
      left: { delay: 0.55, span: 0.4, pop: 0.12 }, right: { delay: 0.6, span: 0.4, pop: 0.12 },
    },
    'installed>resolving': { left: { span: 0.5 }, right: { span: 0.5 }, linkL: { delay: 0.3, span: 0.4 }, linkR: { delay: 0.3, span: 0.4 }, root: { delay: 0.5, span: 0.5 } },
  },
}));

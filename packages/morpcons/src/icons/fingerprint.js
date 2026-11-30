/** @mc-source  Fingerprint: idle → scanning → verified — a scan line sweeps, then the outer ridge closes into a ring around a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const scan = line(4, 12, 20, 12);
const ridge = (r, l, rt) => `M ${12 - r} ${l} L ${12 - r} 12 A ${r} ${r} 0 0 1 ${12 + r} 12 L ${12 + r} ${rt}`;
const DIM = 0.4;
const inner = { origin: [12, 12], scanning: { opacity: DIM }, verified: { opacity: 0, scale: 0.5 } };
const keys = ['core', 'r1'];

export default registerMorpCon(defineMorpCon({
  name: 'fingerprint',
  title: 'Fingerprint',
  category: 'identity',
  tier: 'paid',
  tags: ['fingerprint', 'biometric', 'touch id', 'scan', 'identity', 'auth', 'verified', 'unlock'],
  states: ['idle', 'scanning', 'verified'],
  revert: { verified: 1700 },
  duration: 520,
  parts: {
    core: { d: ridge(2, 15.5, 19), ...inner },
    r1: { d: ridge(5.5, 19.5, 15), ...inner },
    outer: {
      d: 'M 3 14 L 3 12 A 9 9 0 0 1 21 12 A 9 9 0 0 1 21 12 L 21 15.5',
      scanning: { opacity: DIM },
      verified: { d: 'M 3 12 L 3 12 A 9 9 0 0 1 21 12 A 9 9 0 0 1 3 12 L 3 12' },
    },
    scan: { d: scan, draw: 0, scanning: { draw: 1 } },
    check: { d: poly([7.5, 12.4], [10.6, 15.5], [16.5, 9.2]), draw: 0, verified: { draw: 1 } },
  },
  loops: {
    scanning: (t) => {
      const y = 6.5 * Math.sin(t / 320);
      return { scan: { y } };
    },
  },
  transitions: {
    'idle>scanning': { scan: { ease: 'out' } },
    'scanning>verified': {
      scan: { span: 0.3 },
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: i * 0.08, span: 0.45, ease: 'in' }])),
      outer: { delay: 0.1, span: 0.6 },
      check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.15 },
    },
    'verified>idle': {
      check: { span: 0.35 },
      outer: { delay: 0.2, span: 0.6 },
      ...Object.fromEntries(keys.map((k, i) => [k, { delay: 0.35 + (1 - i) * 0.1, span: 0.5, ease: 'out' }])),
    },
  },
}));

/** @mc-source  DNS: idle → resolving → resolved — the globe spins while it looks up, then its lines give way to a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const G = [12, 9];
const meridian = 'M 12 2.5 C 9.6 4.6 9.6 13.4 12 15.5 C 14.4 13.4 14.4 4.6 12 2.5 Z';
const check = poly([8.8, 9.2], [11.1, 11.5], [15.3, 7]);

export default registerMorpCon(defineMorpCon({
  name: 'dns',
  title: 'DNS',
  category: 'networks',
  tier: 'paid',
  tags: ['dns', 'domain', 'resolve', 'lookup', 'nameserver', 'record'],
  states: ['idle', 'resolving', 'resolved'],
  revert: { resolved: 1800 },
  duration: 480,
  parts: {
    globe: { d: circle(G[0], G[1], 6.5), origin: G },
    meridian: { d: meridian, origin: G, resolved: { opacity: 0, scale: 0.6 } },
    equator: { d: line(5.5, 9, 18.5, 9), origin: G, resolved: { opacity: 0, d: line(9, 9, 15, 9) } },
    check: { d: check, origin: G, draw: 0, resolved: { draw: 1 } },
    stem: { d: line(12, 15.5, 12, 20.5) },
    bar: { d: line(4.5, 20.5, 19.5, 20.5) },
  },
  loops: {
    // the meridian sweeps side to side: the globe turns while it looks up
    resolving: (t) => ({ meridian: { x: 1.6 * Math.sin(t / 260) } }),
  },
  transitions: {
    'resolving>resolved': {
      meridian: { span: 0.4 },
      equator: { span: 0.4 },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
      globe: { delay: 0.3, span: 0.7, pop: 0.06 },
    },
    'resolved>idle': { check: { span: 0.45 }, meridian: { delay: 0.35, span: 0.65, ease: 'out' }, equator: { delay: 0.35, span: 0.65, ease: 'out' } },
    'idle>resolved': {
      meridian: { span: 0.4 },
      equator: { span: 0.4 },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
      globe: { delay: 0.3, span: 0.7, pop: 0.06 },
    },
  },
}));

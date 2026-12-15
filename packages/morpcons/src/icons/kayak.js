/** @mc-source  Kayak: idle ↔ paddling — the double paddle dips left then right while ripples trail behind the bobbing hull. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const P = [12, 10.5];
const ride = ['hull', 'head', 'body', 'paddle'];

export default registerMorpCon(defineMorpCon({
  name: 'kayak',
  title: 'Kayak',
  category: 'trips',
  tier: 'paid',
  tags: ['kayak', 'canoe', 'paddle', 'river'],
  states: ['idle', 'paddling'],
  duration: 560,
  parts: {
    hull: { d: 'M 2.5 14 C 6 19 18 19 21.5 14 C 17 12.3 7 12.3 2.5 14 Z' },
    head: { d: circle(12, 6.5, 1.5) },
    body: { d: line(12, 8.8, 12, 12.6) },
    paddle: { d: 'M 6 10.5 L 18 10.5 M 6 9 L 6 12 M 18 9 L 18 12', origin: P, rotate: -18, paddling: { rotate: 0 } },
    rip1: { d: line(4, 21, 4, 21), opacity: 0, paddling: { d: line(3, 21, 7.5, 21), opacity: 1 } },
    rip2: { d: line(10, 21, 10, 21), opacity: 0, paddling: { d: line(9.5, 21, 12.5, 21), opacity: 0.6 } },
  },
  loops: {
    paddling: (t) => {
      const out = { paddle: { rotate: 26 * Math.sin(t / 260) } };
      const y = 0.3 * Math.sin(t / 130);
      for (const k of ride) out[k] = { ...(out[k] || {}), y };
      out.rip1 = { x: -1.2 * ((t / 900) % 1), opacity: 1 - 0.6 * ((t / 900) % 1) };
      out.rip2 = { x: -1.2 * ((t / 900 + 0.5) % 1), opacity: 1 - 0.6 * ((t / 900 + 0.5) % 1) };
      return out;
    },
  },
  transitions: {
    'idle>paddling': { paddle: { span: 0.6, ease: 'out' }, rip1: { delay: 0.3, span: 0.7, ease: 'out' }, rip2: { delay: 0.45, span: 0.55, ease: 'out' } },
    'paddling>idle': { rip1: { span: 0.4 }, rip2: { span: 0.4 }, paddle: { span: 0.8, ease: 'out' } },
  },
}));

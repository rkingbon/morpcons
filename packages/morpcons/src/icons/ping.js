/** @mc-source  Ping: idle → pinging — the link shrinks to a packet that bounces between the nodes; each node pulses as it lands. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const L = [4.5, 12];
const R = [19.5, 12];
const RANGE = 4;

export default registerMorpCon(defineMorpCon({
  name: 'ping',
  title: 'Ping',
  category: 'networks',
  tier: 'paid',
  tags: ['ping', 'latency', 'response time', 'echo', 'test', 'network'],
  states: ['idle', 'pinging'],
  duration: 480,
  parts: {
    left: { d: circle(L[0], L[1], 2.5), origin: L, pinging: { fill: 1 } },
    right: { d: circle(R[0], R[1], 2.5), origin: R },
    link: { d: line(9.5, 12, 14.5, 12), origin: [12, 12], pinging: { d: line(11.6, 12, 12.4, 12) } },
  },
  loops: {
    // the packet runs out and back; the far node pulses on arrival, the near one on return
    pinging: (t) => {
      const p = Math.sin((2 * Math.PI * t) / 1200);
      return {
        link: { x: RANGE * p },
        right: { scale: 1 + 0.18 * Math.pow(Math.max(0, p), 8) },
        left: { scale: 1 + 0.18 * Math.pow(Math.max(0, -p), 8) },
      };
    },
  },
  transitions: {
    'idle>pinging': { link: { span: 0.6, ease: 'inOut' }, left: { delay: 0.3, span: 0.5, pop: 0.15 } },
    'pinging>idle': { link: { span: 0.6, ease: 'out' }, left: { span: 0.5 } },
  },
}));

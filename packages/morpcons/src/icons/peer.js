/** @mc-source  Peer to Peer: idle → transferring — the link splits into two packets that stream past each other in both directions. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const A = [5.5, 18.5];
const B = [18.5, 5.5];
const U = [Math.SQRT1_2, -Math.SQRT1_2]; // A → B
const N = [Math.SQRT1_2, Math.SQRT1_2]; // across the link
const at = (s, n) => [12 + U[0] * s + N[0] * n, 12 + U[1] * s + N[1] * n];
const OFF = 2.2;
const RUN = 2;
const [p1x, p1y] = at(-1.5, -OFF);
const [p2x, p2y] = at(1.5, OFF);
const [l0x, l0y] = at(-4.2, 0);
const [l1x, l1y] = at(4.2, 0);

export default registerMorpCon(defineMorpCon({
  name: 'peer',
  title: 'Peer to Peer',
  category: 'networks',
  tier: 'paid',
  tags: ['p2p', 'peer to peer', 'direct', 'transfer', 'share', 'torrent'],
  states: ['idle', 'transferring'],
  duration: 520,
  parts: {
    a: { d: circle(A[0], A[1], 3), origin: A },
    b: { d: circle(B[0], B[1], 3), origin: B },
    link: { d: line(l0x, l0y, l1x, l1y), origin: [12, 12], transferring: { draw: 0, opacity: 0 } },
    p1: { d: circle(12, 12, 0.3), fill: 1, origin: [12, 12], opacity: 0, transferring: { d: circle(p1x, p1y, 1), opacity: 1 } },
    p2: { d: circle(12, 12, 0.3), fill: 1, origin: [12, 12], opacity: 0, transferring: { d: circle(p2x, p2y, 1), opacity: 1 } },
  },
  loops: {
    // p1 runs A → B on one lane while p2 runs B → A on the other
    transferring: (t) => {
      const s = RUN * Math.sin((2 * Math.PI * t) / 1300);
      return {
        p1: { x: U[0] * s, y: U[1] * s },
        p2: { x: -U[0] * s, y: -U[1] * s },
        a: { scale: 1 + 0.12 * Math.pow(Math.max(0, -Math.sin((2 * Math.PI * t) / 1300)), 6) },
        b: { scale: 1 + 0.12 * Math.pow(Math.max(0, Math.sin((2 * Math.PI * t) / 1300)), 6) },
      };
    },
  },
  transitions: {
    'idle>transferring': { link: { span: 0.5 }, p1: { delay: 0.2, span: 0.6, ease: 'outBack' }, p2: { delay: 0.3, span: 0.6, ease: 'outBack' } },
    'transferring>idle': { p1: { span: 0.5 }, p2: { span: 0.5 }, link: { delay: 0.3, span: 0.7, ease: 'out' } },
  },
}));

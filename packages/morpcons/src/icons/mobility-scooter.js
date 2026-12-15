/** @mc-source  Mobility Scooter: idle ↔ moving — the scooter rolls forward, the tiller tilts toward the rider and speed lines streak out behind the seat. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const ride = { x: 1 };
const body = ['seat', 'post', 'deck', 'rear', 'front'];

export default registerMorpCon(defineMorpCon({
  name: 'mobility-scooter',
  title: 'Mobility Scooter',
  category: 'inclusive',
  tier: 'paid',
  tags: ['mobility scooter', 'scooter', 'elderly', 'mobility', 'disability', 'ride'],
  states: ['idle', 'moving'],
  duration: 560,
  parts: {
    seat: { d: poly([4.5, 5], [5.5, 10.5], [11, 10.5]), moving: ride },
    post: { d: line(8.5, 10.5, 8.5, 14), moving: ride },
    deck: { d: line(4, 14, 17.5, 14), moving: ride },
    tiller: { d: poly([17.5, 14], [15.5, 5.5], [13, 5.5]), origin: [17.5, 14], moving: { x: 1, rotate: -8 } },
    rear: { d: circle(6.5, 18.5, 2.3), moving: ride },
    front: { d: circle(18, 18.5, 2.3), moving: ride },
    sp1: { d: line(3.5, 8, 3.5, 8), opacity: 0, moving: { d: line(2, 8, 3.6, 8), opacity: 1 } },
    sp2: { d: line(3.5, 11.5, 3.5, 11.5), opacity: 0, moving: { d: line(2, 11.5, 3.6, 11.5), opacity: 1 } },
  },
  transitions: {
    'idle>moving': {
      ...Object.fromEntries(body.map((k) => [k, { span: 0.7, ease: 'outBack' }])),
      tiller: { span: 0.8, ease: 'outBack' },
      sp1: { delay: 0.35, span: 0.65, ease: 'out' }, sp2: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'moving>idle': { sp1: { span: 0.35 }, sp2: { span: 0.35 } },
  },
  loops: {
    moving: (t) => {
      const b = Math.abs(Math.sin((t / 1000) * Math.PI * 2 * 1.2)) * -0.35;
      return Object.fromEntries(['seat', 'post', 'deck', 'tiller'].map((k) => [k, { y: b }]));
    },
  },
}));

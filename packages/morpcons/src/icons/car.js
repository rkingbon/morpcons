/** @mc-source  Car: idle ↔ driving — the car rolls forward, wheels turning, and speed lines streak in behind the cabin. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

// Side view facing right, 16 wide; ox = rear x. Wheels at ox+4 and ox+12.5 on ground y 17.
const body = (o) =>
  `M ${o + 14.5} 17 L ${o + 15} 17 C ${o + 15.6} 17 ${o + 16} 16.6 ${o + 16} 16 L ${o + 16} 13.3 ` +
  `C ${o + 16} 12.4 ${o + 15.4} 11.7 ${o + 14.6} 11.5 L ${o + 12.2} 10.8 L ${o + 10} 8 ` +
  `C ${o + 9.6} 7.4 ${o + 9} 7 ${o + 8.2} 7 L ${o + 4} 7 C ${o + 3.3} 7 ${o + 2.8} 7.4 ${o + 2.5} 8 ` +
  `L ${o + 1.2} 10.8 C ${o + 0.5} 11.3 ${o} 12.2 ${o} 13.2 L ${o} 16 C ${o} 16.6 ${o + 0.4} 17 ${o + 1} 17 L ${o + 2} 17`;
const I = 4, D = 6;
const car = (o) => ({
  body: body(o), sill: line(o + 6, 17, o + 10.5, 17), rear: circle(o + 4, 17, 2), front: circle(o + 12.5, 17, 2),
});
const a = car(I), b = car(D);

export default registerMorpCon(defineMorpCon({
  name: 'car',
  title: 'Car',
  category: 'vehicles',
  tier: 'free',
  tags: ['car', 'auto', 'drive', 'vehicle', 'sedan'],
  states: ['idle', 'driving'],
  duration: 560,
  parts: {
    body: { d: a.body, driving: { d: b.body } },
    sill: { d: a.sill, driving: { d: b.sill } },
    rear: { d: a.rear, origin: [8, 17], driving: { d: b.rear } },
    front: { d: a.front, origin: [16.5, 17], driving: { d: b.front } },
    speedA: { d: line(5, 9.5, 5, 9.5), opacity: 0, driving: { d: line(2.5, 9.5, 6.5, 9.5), opacity: 1 } },
    speedB: { d: line(4, 13, 4, 13), opacity: 0, driving: { d: line(2, 13, 4, 13), opacity: 1 } },
  },
  loops: {
    driving: (t) => ({
      body: { y: -0.25 * Math.abs(Math.sin(t / 140)) },
      speedA: { x: -0.6 * Math.abs(Math.sin(t / 200)) },
      speedB: { x: -0.6 * Math.abs(Math.cos(t / 200)) },
    }),
  },
  transitions: {
    'idle>driving': {
      body: { span: 0.7, ease: 'outBack' }, sill: { span: 0.7, ease: 'outBack' },
      rear: { span: 0.7, ease: 'outBack' }, front: { span: 0.7, ease: 'outBack' },
      speedA: { delay: 0.35, span: 0.65, ease: 'out' }, speedB: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'driving>idle': {
      speedA: { span: 0.4 }, speedB: { span: 0.4 },
      body: { delay: 0.15, span: 0.85, ease: 'out' }, sill: { delay: 0.15, span: 0.85, ease: 'out' },
      rear: { delay: 0.15, span: 0.85, ease: 'out' }, front: { delay: 0.15, span: 0.85, ease: 'out' },
    },
  },
}));

/** @mc-source  Huddle: idle ↔ joined — the headphones clamp on and the dots between the cups grow into pulsing voice bars. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const band = (x1, x2) => `M ${x1} 16 L ${x1} 12 A ${(x2 - x1) / 2} ${(x2 - x1) / 2} 0 0 1 ${x2} 12 L ${x2} 16`;
const bars = [[9, 2], [12, 3.5], [15, 2]];

const parts = {};
bars.forEach(([x, h], i) => {
  parts[`b${i}`] = { d: line(x, 16, x, 16), origin: [x, 16], joined: { d: line(x, 16 - h, x, 16 + h) } };
});

export default registerMorpCon(defineMorpCon({
  name: 'huddle',
  title: 'Huddle',
  category: 'messaging',
  tier: 'paid',
  tags: ['huddle', 'audio room', 'voice chat', 'quick call', 'slack', 'talk'],
  states: ['idle', 'joined'],
  duration: 520,
  parts: {
    band: { d: band(3, 21), joined: { d: band(3.5, 20.5) } },
    cupL: { d: rect(3, 13, 3, 7, 1.5), joined: { d: rect(3.5, 13, 3, 7, 1.5), fill: 1 } },
    cupR: { d: rect(18, 13, 3, 7, 1.5), joined: { d: rect(17.5, 13, 3, 7, 1.5), fill: 1 } },
    ...parts,
  },
  timing: { band: { ease: 'outBack' }, cupL: { ease: 'outBack' }, cupR: { ease: 'outBack' } },
  transitions: {
    'idle>joined': {
      band: { span: 0.6, ease: 'outBack' },
      cupL: { span: 0.6, ease: 'outBack' },
      cupR: { span: 0.6, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(parts).map((k, i) => [k, { delay: 0.25 + i * 0.1, span: 0.55, ease: 'outBack' }])),
    },
    'joined>idle': {
      ...Object.fromEntries(Object.keys(parts).map((k) => [k, { span: 0.5 }])),
      band: { delay: 0.3, span: 0.7 },
      cupL: { delay: 0.3, span: 0.7 },
      cupR: { delay: 0.3, span: 0.7 },
    },
  },
  loops: {
    joined: (t) => Object.fromEntries(Object.keys(parts).map((k, i) => [k, { scale: 0.7 + 0.3 * (0.5 + 0.5 * Math.sin(t / 170 + i * 1.9)) }])),
  },
}));

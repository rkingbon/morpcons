/** @mc-source  Germ: idle ↔ spreading — the spiky cell pulses and shrinks back as two small copies split off and drift out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const spike = (cx, cy, r, len, a) => {
  const [x1, y1] = polar(cx, cy, r, a);
  const [x2, y2] = polar(cx, cy, r + len, a);
  return line(x1, y1, x2, y2);
};

const spikes = {};
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  spikes[`s${i}`] = { d: spike(12, 12, 5.5, 3, a), spreading: { d: spike(9.5, 9.5, 4, 2.5, a) } };
}

export default registerMorpCon(defineMorpCon({
  name: 'germ',
  title: 'Germ',
  category: 'health',
  tier: 'paid',
  tags: ['germ', 'virus', 'bacteria', 'infection', 'contagious'],
  states: ['idle', 'spreading'],
  duration: 600,
  parts: {
    body: { d: circle(12, 12, 5.5), spreading: { d: circle(9.5, 9.5, 4) } },
    dot1: { d: circle(10.5, 11, 1), fill: 1, spreading: { d: circle(9, 9, 0.9) } },
    dot2: { d: circle(13.6, 13.4, 0.8), fill: 1, spreading: { d: circle(11, 10.8, 0.6), opacity: 0 } },
    ...spikes,
    c1: { d: circle(13, 13, 0), opacity: 0, spreading: { d: circle(18.5, 13.5, 2), opacity: 1 } },
    c2: { d: circle(13, 13, 0), opacity: 0, spreading: { d: circle(13.5, 18.5, 2), opacity: 1 } },
  },
  loops: {
    spreading: (t) => {
      const a = Math.sin((t / 1400) * Math.PI * 2);
      const b = Math.sin((t / 1400 - 0.35) * Math.PI * 2);
      return { c1: { x: 0.6 * a, y: -0.4 * a }, c2: { x: -0.4 * b, y: 0.6 * b } };
    },
  },
  transitions: {
    'idle>spreading': {
      body: { span: 0.6, pop: 0.12 },
      c1: { delay: 0.3, span: 0.7, ease: 'outBack' },
      c2: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
    'spreading>idle': { c1: { span: 0.55 }, c2: { span: 0.55 }, body: { delay: 0.2, span: 0.8, ease: 'outBack' } },
  },
}));

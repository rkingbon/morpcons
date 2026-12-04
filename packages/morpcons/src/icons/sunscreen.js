/** @mc-source  Sunscreen: off ↔ applied — the tube squeezes, the sun's rays pull in and a shield draws around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar, polygon, rect } from '../shapes.js';

const tube = (pinch) => polygon([3, 3], [11, 3], [10.6 - pinch, 9.5], [9.5, 15.5], [4.5, 15.5], [3.4 + pinch, 9.5]);
const SX = 17;
const SY = 10.5;

const rays = {};
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  const [x1, y1] = polar(SX, SY, 3.6, a);
  const [x2, y2] = polar(SX, SY, 4.8, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), applied: { draw: 0, opacity: 0 } };
}

export default registerMorpCon(defineMorpCon({
  name: 'sunscreen',
  title: 'Sunscreen',
  category: 'health',
  tier: 'paid',
  tags: ['sunscreen', 'spf', 'sun', 'skin', 'lotion'],
  states: ['off', 'applied'],
  duration: 600,
  parts: {
    tube: { d: tube(0), applied: { d: tube(1.4) } },
    cap: { d: rect(4.5, 17.5, 5, 3.5, 1) },
    core: { d: circle(SX, SY, 2), applied: { d: circle(SX, SY, 1.6) } },
    ...rays,
    shield: {
      d: `M ${SX} 4 L 21.5 5.8 L 21.5 11.2 C 21.5 15.6 ${SX} 18.5 ${SX} 18.5 C ${SX} 18.5 12.5 15.6 12.5 11.2 L 12.5 5.8 Z`,
      draw: 0,
      applied: { draw: 1 },
    },
  },
  timing: {
    tube: { span: 0.5, ease: 'outBack' },
    ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.1 + i * 0.02, span: 0.35 }])),
  },
  transitions: {
    'off>applied': { core: { delay: 0.2, span: 0.4 }, shield: { delay: 0.35, span: 0.65, ease: 'out' } },
    'applied>off': {
      shield: { span: 0.45 },
      core: { delay: 0.3, span: 0.5, ease: 'outBack' },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.4 + i * 0.03, span: 0.39, ease: 'outBack' }])),
    },
  },
}));

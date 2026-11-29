/** @mc-source  Light bulb: off ↔ on — the filament lights up and rays fan out around the glass. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, polar } from '../shapes.js';

const C = [12, 11.5];
const glass = 'M 9.5 18 L 9.5 16.9 C 9.5 15.6 7.5 14.6 7.5 11.5 A 4.5 4.5 0 0 1 16.5 11.5 C 16.5 14.6 14.5 15.6 14.5 16.9 L 14.5 18 Z';

const rays = {};
[180, 225, 270, 315, 0].forEach((a, i) => {
  const [x1, y1] = polar(C[0], C[1], 7.5, a);
  const [x2, y2] = polar(C[0], C[1], 9.5, a);
  const [x0, y0] = polar(C[0], C[1], 6.8, a);
  rays[`r${i}`] = { d: line(x0, y0, x0, y0 + 0.001), opacity: 0, on: { d: line(x1, y1, x2, y2), opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'bulb',
  title: 'Light Bulb',
  category: 'ai',
  tier: 'free',
  tags: ['bulb', 'idea', 'light', 'lamp', 'tip', 'insight', 'on', 'off', 'suggestion'],
  states: ['off', 'on'],
  duration: 560,
  parts: {
    glass: { d: glass, origin: [12, 18] },
    base: { d: line(10.5, 21, 13.5, 21) },
    filament: { d: poly([10.2, 15.6], [12, 13.2], [13.8, 15.6]), draw: 0, on: { draw: 1 } },
    ...rays,
  },
  timing: Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.2 + i * 0.07, span: 0.52, ease: 'outBack' }])),
  transitions: {
    'off>on': { glass: { span: 0.5, pop: 0.08 }, filament: { span: 0.4, ease: 'out' } },
    'on>off': {
      filament: { delay: 0.3, span: 0.7 },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.05, span: 0.5, ease: 'in' }])),
    },
  },
}));

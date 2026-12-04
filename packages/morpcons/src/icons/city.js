/** @mc-source  City: day ↔ night — the sun sinks behind the skyline, a crescent moon rises and window lights appear. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const SKYLINE = 'M 2.5 21 L 2.5 12 L 7 12 L 7 7 L 12 7 L 12 13.5 L 16 13.5 L 16 10.5 L 21.5 10.5 L 21.5 21 Z';
const crescent = (cx, cy) =>
  `M ${cx + 0.8} ${cy - 2.1} A 2.25 2.25 0 1 0 ${cx + 0.8} ${cy + 2.1} A 1.75 1.75 0 0 1 ${cx + 0.8} ${cy - 2.1} Z`;

const WINDOWS = [[9.5, 10.5], [9.5, 14.5], [4.75, 15.5], [18.75, 14]];
const windows = {};
const winOn = {};
const winOff = {};
WINDOWS.forEach(([x, y], i) => {
  windows[`w${i}`] = { d: circle(x, y, 0), fill: 1, opacity: 0, night: { d: circle(x, y, 0.9), opacity: 1 } };
  winOn[`w${i}`] = { delay: 0.5 + i * 0.1, span: 0.2, ease: 'out' };
  winOff[`w${i}`] = { delay: i * 0.04, span: 0.3 };
});

export default registerMorpCon(defineMorpCon({
  name: 'city',
  title: 'City',
  category: 'architecture',
  tier: 'paid',
  tags: ['city', 'skyline', 'urban', 'downtown', 'town'],
  states: ['day', 'night'],
  duration: 650,
  parts: {
    sky: { role: 'mask', d: SKYLINE, fill: 1 },
    sun: { d: circle(18.75, 5.25, 2.25), mask: 'sky', night: { d: circle(18.75, 14.5, 2.25) } },
    moon: { d: crescent(4.25, 16), mask: 'sky', day: { opacity: 0 }, night: { d: crescent(4.25, 5), opacity: 1 } },
    skyline: { d: SKYLINE },
    ...windows,
  },
  transitions: {
    'day>night': {
      sun: { span: 0.55, ease: 'in' },
      moon: { delay: 0.35, span: 0.65, ease: 'out' },
      ...winOn,
    },
    'night>day': {
      ...winOff,
      moon: { span: 0.55, ease: 'in' },
      sun: { delay: 0.35, span: 0.65, ease: 'out' },
    },
  },
}));

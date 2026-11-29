/** @mc-source  Light ↔ Dark — the sun's rays retract and a bite turns it into a moon. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

// Moon = circle (12,12) r8 cut by a bite circle (18,6) r7. The inner edge of the
// crescent is the bite circle's arc between the two intersection points.
const inner = 'M 19.968 12.718 A 7 7 0 0 1 11.282 4.032';

const rays = {};
for (let i = 0; i < 8; i++) {
  const a = i * 45;
  const [x1, y1] = polar(12, 12, 7, a);
  const [x2, y2] = polar(12, 12, 9.5, a);
  rays[`r${i}`] = { d: line(x1, y1, x2, y2), dark: { draw: 0, rotate: 45, opacity: 0 } };
}

export default registerMorpCon(defineMorpCon({
  name: 'theme',
  title: 'Light / Dark',
  category: 'theme',
  tier: 'free',
  tags: ['sun', 'moon', 'dark mode', 'light mode', 'theme', 'appearance'],
  states: ['light', 'dark'],
  duration: 620,
  parts: {
    bite: { role: 'mask', d: circle(18, 6, 7), fill: 1, x: 10, y: -10, dark: { x: 0, y: 0 } },
    core: { d: circle(12, 12, 4), mask: 'bite', dark: { d: circle(12, 12, 8) } },
    inner: { d: inner, draw: 0, dark: { draw: 1 } },
    ...rays,
  },
  timing: {
    core: { ease: 'outBack' },
    ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: i * 0.03, span: 0.55 }])),
  },
  transitions: {
    'light>dark': { bite: { delay: 0.2, span: 0.8 }, inner: { delay: 0.45, span: 0.55 } },
    'dark>light': {
      bite: { span: 0.6 },
      inner: { span: 0.3 },
      ...Object.fromEntries(Object.keys(rays).map((k, i) => [k, { delay: 0.35 + i * 0.03, span: 0.45, ease: 'outBack' }])),
    },
  },
}));

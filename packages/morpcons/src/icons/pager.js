/** @mc-source  Pager: idle ↔ buzzing — the pager shakes, its message line breaks into a row of dots and buzz marks pulse at its sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

// Idle: one short left-aligned message line made of three pieces; buzzing: each piece becomes a dot.
const segs = {};
[[9, 10.5, 9], [10.5, 12, 12], [12, 13.5, 15]].forEach(([a, b, x], i) => {
  segs[`seg${i}`] = { d: line(a, 12, b, 12), buzzing: { d: line(x, 12, x + 0.01, 12) } };
});
const segKeys = Object.keys(segs);

export default registerMorpCon(defineMorpCon({
  name: 'pager',
  title: 'Pager',
  category: 'hardware',
  tier: 'paid',
  tags: ['pager', 'beeper', 'restaurant buzzer', 'notify', 'alert', 'device'],
  states: ['idle', 'buzzing'],
  duration: 520,
  parts: {
    body: { d: rect(3.5, 5, 17, 14, 3) },
    screen: { d: rect(6.5, 8.5, 11, 7, 1.5) },
    ...segs,
    buzzL: { d: line(2, 10, 2, 14), draw: 0, opacity: 0, buzzing: { draw: 1, opacity: 1 } },
    buzzR: { d: line(22, 10, 22, 14), draw: 0, opacity: 0, buzzing: { draw: 1, opacity: 1 } },
  },
  transitions: {
    'idle>buzzing': {
      body: { span: 0.8, shake: 1 },
      screen: { span: 0.8, shake: 1 },
      ...Object.fromEntries(segKeys.map((k, i) => [k, { delay: 0.15 + i * 0.1, span: 0.5, ease: 'outBack' }])),
      buzzL: { delay: 0.3, span: 0.5, ease: 'out' },
      buzzR: { delay: 0.3, span: 0.5, ease: 'out' },
    },
    'buzzing>idle': { buzzL: { span: 0.35 }, buzzR: { span: 0.35 }, ...Object.fromEntries(segKeys.map((k) => [k, { delay: 0.2, span: 0.6, ease: 'inOut' }])) },
  },
  loops: {
    buzzing: (t) => {
      const j = 0.6 * Math.sin(t / 30) * Math.max(0, Math.sin(t / 400));
      const o = 0.55 + 0.45 * Math.cos(t / 160);
      const shift = Object.fromEntries(['body', 'screen', ...segKeys].map((k) => [k, { x: j }]));
      return { ...shift, buzzL: { opacity: o }, buzzR: { opacity: o } };
    },
  },
}));

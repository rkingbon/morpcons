/** @mc-source  Fire Station: idle ↔ alarm — the roof beacon lights and flashes while the bay door rolls up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// Roller door slats; they roll up into the top of the bay.
const SLATS = [15.5, 18];
const slats = {};
const up = {};
const down = {};
SLATS.forEach((y, i) => {
  slats[`s${i}`] = { d: line(8, y, 16, y), alarm: { d: line(8, 12.5, 16, 12.5), opacity: 0 } };
  up[`s${i}`] = { delay: 0.25 + (1 - i) * 0.1, span: 0.55, ease: 'inOut' };
  down[`s${i}`] = { delay: i * 0.1, span: 0.6, ease: 'inOut' };
});

const ray = (d) => ({ d, opacity: 0, alarm: { opacity: 1 } });

export default registerMorpCon(defineMorpCon({
  name: 'fire-station',
  title: 'Fire Station',
  category: 'architecture',
  tier: 'paid',
  tags: ['fire', 'station', 'firehouse', 'emergency', 'department'],
  states: ['idle', 'alarm'],
  duration: 620,
  parts: {
    body: { d: 'M 3 21 L 3 9.5 L 21 9.5 L 21 21' },
    ground: { d: line(2, 21, 22, 21) },
    bay: { d: 'M 6 21 L 6 13 L 18 13 L 18 21' },
    beacon: { d: 'M 10.5 9.5 L 10.5 7.5 A 1.5 1.5 0 0 1 13.5 7.5 L 13.5 9.5', origin: [12, 8], alarm: { fill: 1 } },
    rL: ray(line(8.5, 6.5, 7, 5.5)),
    rT: ray(line(12, 3.5, 12, 2)),
    rR: ray(line(15.5, 6.5, 17, 5.5)),
    ...slats,
  },
  loops: {
    alarm: (t) => {
      const on = Math.sin(t / 160) > -0.2 ? 1 : 0.15;
      return { rL: { opacity: on }, rT: { opacity: on }, rR: { opacity: on } };
    },
  },
  transitions: {
    'idle>alarm': {
      beacon: { span: 0.35, pop: 0.2 },
      rL: { span: 0.4, flash: 1 },
      rT: { span: 0.4, flash: 1 },
      rR: { span: 0.4, flash: 1 },
      ...up,
    },
    'alarm>idle': {
      rL: { span: 0.3 },
      rT: { span: 0.3 },
      rR: { span: 0.3 },
      beacon: { delay: 0.5, span: 0.5 },
      ...down,
    },
  },
}));

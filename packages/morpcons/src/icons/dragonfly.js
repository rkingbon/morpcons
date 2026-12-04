/** @mc-source  Dragonfly: hovering ↔ darting — four wings flutter, then the body zips forward leaving two speed lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line } from '../shapes.js';

// Elliptical wing, 8 points, rotated by `rot` degrees around its centre.
const wing = (cx, cy, rx, ry, rot) => {
  const r = (rot * Math.PI) / 180;
  return blob(Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    const x = rx * Math.cos(a), y = ry * Math.sin(a);
    return [cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)];
  }));
};
const UP = { y: -1.2 };
const wings = (dart) => ({
  uL: wing(dart ? 6.4 : 6.2, dart ? 7.4 : 6.6, 4.4, 1.8, dart ? 10 : -10),
  uR: wing(dart ? 17.6 : 17.8, dart ? 7.2 : 6.4, 4.4, 1.8, dart ? -10 : 10),
  lL: wing(dart ? 7 : 6.8, dart ? 12.2 : 12,    3.8, 1.6, dart ? 26 : 8),
  lR: wing(dart ? 17 : 17.2, dart ? 12.2 : 12,    3.8, 1.6, dart ? -26 : -8),
});
const H = wings(false), D = wings(true);

export default registerMorpCon(defineMorpCon({
  name: 'dragonfly',
  title: 'Dragonfly',
  category: 'creatures',
  tier: 'paid',
  tags: ['dragonfly', 'insect', 'pond', 'wings', 'fly'],
  states: ['hovering', 'darting'],
  duration: 520,
  parts: {
    head: { d: circle(12, 3.8, 1.4), fill: 1, darting: UP },
    body: { d: line(12, 6, 12, 20.4), darting: UP },
    uL: { d: H.uL, origin: [10.6, 7], darting: { d: D.uL, ...UP } },
    uR: { d: H.uR, origin: [13.4, 7], darting: { d: D.uR, ...UP } },
    lL: { d: H.lL, origin: [10.8, 12.4], darting: { d: D.lL, ...UP } },
    lR: { d: H.lR, origin: [13.2, 12.4], darting: { d: D.lR, ...UP } },
    spdL: { d: line(8.2, 16.6, 8.2, 20.6), draw: 0, darting: { draw: 1 } },
    spdR: { d: line(15.8, 16.6, 15.8, 20.6), draw: 0, darting: { draw: 1 } },
  },
  transitions: {
    'hovering>darting': {
      head: { span: 0.6, ease: 'outBack' },
      body: { span: 0.6, ease: 'outBack' },
      uL: { span: 0.7, ease: 'outBack' },
      uR: { span: 0.7, ease: 'outBack' },
      lL: { delay: 0.05, span: 0.7, ease: 'outBack' },
      lR: { delay: 0.05, span: 0.7, ease: 'outBack' },
      spdL: { delay: 0.4, span: 0.6, ease: 'out' },
      spdR: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'darting>hovering': {
      spdL: { span: 0.4 },
      spdR: { span: 0.4 },
      head: { delay: 0.1, span: 0.8, ease: 'inOut' },
      body: { delay: 0.1, span: 0.8, ease: 'inOut' },
      uL: { delay: 0.1, span: 0.8, ease: 'inOut' },
      uR: { delay: 0.1, span: 0.8, ease: 'inOut' },
      lL: { delay: 0.1, span: 0.8, ease: 'inOut' },
      lR: { delay: 0.1, span: 0.8, ease: 'inOut' },
    },
  },
  loops: {
    hovering: (t) => {
      const f = Math.sin(t / 55) * 5;
      return { uL: { rotate: f }, uR: { rotate: -f }, lL: { rotate: -f }, lR: { rotate: f } };
    },
    darting: (t) => {
      const f = Math.sin(t / 45) * 3;
      return { uL: { rotate: f }, uR: { rotate: -f }, lL: { rotate: -f }, lR: { rotate: f } };
    },
  },
}));

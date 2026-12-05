/** @mc-source  Thermostat: cool ↔ off ↔ heat — the dial marker swings across the ring while the snowflake's three spokes fold into a flat dash, and the dash rises into a flame. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, circle, line, polar } from '../shapes.js';

const C = [12, 13];
const spoke = (a) => {
  const [x1, y1] = polar(12, 13, 4, a);
  const [x2, y2] = polar(12, 13, 4, a + 180);
  return line(x1, y1, x2, y2);
};
const dash = line(9, 13, 15, 13);
const flamePts = [[12, 8.3, 0], [14.9, 11.8], [15.4, 14.7], [12, 17.6], [8.6, 14.7], [9.2, 11.4, 0], [10.7, 12.7]];
const flame = blob(flamePts);
const flat = blob(flamePts.map(([x, , k]) => (k === 0 ? [x, 13, 0] : [x, 13])));
const s = (a) => ({
  d: spoke(a),
  origin: C,
  off: { d: dash },
  heat: { d: line(12, 13, 12, 13), opacity: 0 },
});

export default registerMorpCon(defineMorpCon({
  name: 'thermostat',
  title: 'Thermostat',
  category: 'household',
  tier: 'free',
  tags: ['thermostat', 'heating', 'cooling', 'climate', 'nest'],
  states: ['cool', 'off', 'heat'],
  duration: 560,
  parts: {
    ring: { d: circle(12, 12, 9.5) },
    marker: { d: circle(12, 5.8, 1), fill: 1, rotate: -55, off: { rotate: 0 }, heat: { rotate: 55 } },
    s0: s(90),
    s1: s(30),
    s2: s(150),
    flame: { d: flat, origin: [12, 17], opacity: 0, off: { opacity: 0 }, heat: { d: flame, opacity: 1 } },
  },
  timing: { marker: { ease: 'outBack' } },
  loops: {
    heat: (t) => ({ flame: { scale: 1 + 0.04 * Math.sin(t / 120), rotate: 2.5 * Math.sin(t / 190) } }),
  },
  transitions: {
    'cool>off': { s0: { span: 0.8 }, s1: { span: 0.8 }, s2: { span: 0.8 } },
    'off>heat': {
      s0: { span: 0.35 }, s1: { span: 0.35 }, s2: { span: 0.35 },
      flame: { delay: 0.1, span: 0.9, ease: 'outBack' },
    },
    'heat>off': { flame: { span: 0.6 }, s0: { delay: 0.45, span: 0.55 }, s1: { delay: 0.45, span: 0.55 }, s2: { delay: 0.45, span: 0.55 } },
    'off>cool': { s0: { ease: 'outBack' }, s1: { ease: 'outBack' }, s2: { ease: 'outBack' } },
    'heat>cool': { flame: { span: 0.5 }, s0: { delay: 0.25, span: 0.75, ease: 'out' }, s1: { delay: 0.25, span: 0.75, ease: 'out' }, s2: { delay: 0.25, span: 0.75, ease: 'out' } },
    'cool>heat': { s0: { span: 0.4 }, s1: { span: 0.4 }, s2: { span: 0.4 }, flame: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));

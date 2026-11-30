/** @mc-source  Fan off ↔ on — three blades around a hub spin up, settle a third of a turn on, and keep turning. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// One rounded blade whose two edges leave the hub ring and meet in a round tip;
// the other two are the same path rotated by 120° / 240° around the hub.
const BLADE = 'M 9.9 9.9 C 9.2 8.4 8.8 7 8.7 5.6 C 8.5 4 9.5 2.6 12 2.6 C 14.5 2.6 15.5 4 15.3 5.6 C 15.2 7 14.8 8.4 14.1 9.9';
const r3 = (n) => Math.round(n * 1000) / 1000;
const turn = (d, deg) => {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  let i = 0;
  let px = 0;
  return d.replace(/-?\d+(\.\d+)?/g, (m) => {
    const n = Number(m);
    if (i++ % 2 === 0) { px = n; return '\u0000'; }
    const dx = px - 12;
    const dy = n - 12;
    return `${r3(12 + dx * c - dy * s)} ${r3(12 + dx * s + dy * c)}`;
  }).replace(/\u0000 /g, '');
};
const blade = (deg) => ({ d: turn(BLADE, deg), on: { rotate: 60 } });

export default registerMorpCon(defineMorpCon({
  name: 'fan',
  title: 'Fan',
  category: 'household',
  tier: 'paid',
  tags: ['fan', 'cooling', 'air', 'ventilation', 'ac', 'climate', 'spin', 'on', 'off'],
  states: ['off', 'on'],
  duration: 600,
  parts: {
    b0: blade(0),
    b1: blade(120),
    b2: blade(240),
    hub: { d: circle(12, 12, 2.8) },
  },
  loops: {
    on: (t) => {
      const r = t * 0.55;
      return { b0: { rotate: r }, b1: { rotate: r }, b2: { rotate: r } };
    },
  },
  timing: {
    b0: { ease: 'in' },
    b1: { ease: 'in' },
    b2: { ease: 'in' },
  },
  transitions: {
    'off>on': { hub: { pop: 0.25, span: 0.5 } },
    'on>off': { b0: { ease: 'out' }, b1: { ease: 'out' }, b2: { ease: 'out' } },
  },
}));

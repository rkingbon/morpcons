/** @mc-source  Glass → Cheers — a second glass slides out from behind the first and the two tilt in to clink. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line } from '../shapes.js';

// A wine glass centered on x = 12: bowl (closed), wine line, stem, foot.
const bowl = blob([[8.6, 5.6, 0.2], [15.4, 5.6, 0.2], [15.2, 10], [12, 13.4], [8.8, 10]]);
const glass = (side) => {
  const x = side * 5.4;
  const rot = -side * 11;
  const o = [12, 20];
  const cheers = { x, rotate: rot };
  const base = side === 1 ? { opacity: 0, cheers: { ...cheers, opacity: 1 } } : { cheers };
  return {
    [`bowl${side < 0 ? 'L' : 'R'}`]: { d: bowl, origin: o, ...base },
    [`wine${side < 0 ? 'L' : 'R'}`]: { d: line(9.2, 8.6, 14.8, 8.6), origin: o, ...base },
    [`stem${side < 0 ? 'L' : 'R'}`]: { d: line(12, 13.4, 12, 19.6), origin: o, ...base },
    [`foot${side < 0 ? 'L' : 'R'}`]: { d: line(9.2, 19.8, 14.8, 19.8), origin: o, ...base },
  };
};
const L = glass(-1);
const Rt = glass(1);
const clink = Object.fromEntries([[12, 4.6, 12, 2.6], [9.6, 4.8, 8.6, 3.2], [14.4, 4.8, 15.4, 3.2]].map((c, i) => [`spark${i}`, { d: line(...c), opacity: 0 }]));
const slide = (delay, ease) => Object.fromEntries(Object.keys({ ...L, ...Rt }).map((k) => [k, { delay, span: 1 - delay, ease }]));

export default registerMorpCon(defineMorpCon({
  name: 'glass-cheers',
  title: 'Glass to Cheers',
  category: 'lifestyle',
  tier: 'paid',
  tags: ['glass', 'cheers', 'toast', 'wine', 'celebrate', 'party', 'drinks', 'congrats', 'clink'],
  states: ['glass', 'cheers'],
  duration: 680,
  parts: { ...L, ...Rt, ...clink },
  transitions: {
    'glass>cheers': {
      ...slide(0, 'outBack'),
      ...Object.fromEntries(Object.keys(clink).map((k) => [k, { delay: 0.5, span: 0.5, flash: 1 }])),
    },
    'cheers>glass': slide(0.05, 'inOut'),
  },
}));

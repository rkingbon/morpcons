/** @mc-source  Snooze: ringing ↔ snoozed — the shaking alarm clock settles and its ring lines curl into floating z letters. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line, poly, polar } from '../shapes.js';

const O = [9.5, 14.5];
const body = { origin: O, snoozed: { rotate: -8 } };
const [l0x, l0y] = polar(9.5, 14.5, 6.5, 135);
const [l1x, l1y] = polar(9.5, 14.5, 6.5, 45);
const rattle = (t) => ({ rotate: 7 * Math.sin(t / 32) * (0.6 + 0.4 * Math.sin(t / 260)) });

export default registerMorpCon(defineMorpCon({
  name: 'snooze',
  title: 'Snooze',
  category: 'time',
  tier: 'free',
  tags: ['snooze', 'later', 'remind later', 'zzz', 'alarm'],
  states: ['ringing', 'snoozed'],
  duration: 680,
  parts: {
    face: { d: arc(9.5, 14.5, 6.5, -90, 270), ...body },
    hands: { d: poly([9.5, 11], [9.5, 14.5], [11.8, 16]), ...body },
    bellL: { d: arc(9.5, 14.5, 9, 208, 240), ...body },
    bellR: { d: arc(9.5, 14.5, 9, 300, 322), ...body },
    legL: { d: line(l0x, l0y, l0x - 1.3, l0y + 1.9), ...body },
    legR: { d: line(l1x, l1y, l1x + 1.3, l1y + 1.9), ...body },
    zBig: {
      d: poly([17.5, 6], [18.5, 5], [19.5, 4], [20.5, 3]),
      origin: [19.5, 4.5],
      snoozed: { d: poly([17.5, 2.5], [21.5, 2.5], [17.5, 6.5], [21.5, 6.5]) },
    },
    zSmall: {
      d: poly([18.5, 10.5], [19.5, 10.5], [20.5, 10.5], [21.5, 10.5]),
      origin: [19.75, 10.75],
      snoozed: { d: poly([18.5, 9.5], [21, 9.5], [18.5, 12], [21, 12]) },
    },
  },
  loops: {
    ringing: (t) => {
      const r = rattle(t);
      const b = { opacity: 0.55 + 0.45 * Math.sin(t / 90) };
      return { face: r, hands: r, bellL: r, bellR: r, legL: r, legR: r, zBig: b, zSmall: b };
    },
    snoozed: (t) => ({ zBig: { y: Math.sin(t / 450) * 0.7 }, zSmall: { y: Math.sin(t / 450 + 1.2) * 0.7 } }),
  },
  timing: {
    zBig: { delay: 0.35, span: 0.65, ease: 'outBack' },
    zSmall: { delay: 0.25, span: 0.65, ease: 'outBack' },
  },
  transitions: {
    'ringing>snoozed': { face: { span: 0.6 }, hands: { span: 0.6 } },
    'snoozed>ringing': { zBig: { delay: 0, span: 0.5 }, zSmall: { delay: 0, span: 0.5 }, face: { wiggle: 12 }, hands: { wiggle: 12 }, bellL: { wiggle: 12 }, bellR: { wiggle: 12 } },
  },
}));

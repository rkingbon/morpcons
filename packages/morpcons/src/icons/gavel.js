/** @mc-source  Moderation: idle ↔ struck — the diagonal gavel swings down onto its sound block and impact lines flash. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const P = [4, 19]; // hand / pivot at the end of the handle
const d = [Math.SQRT1_2, -Math.SQRT1_2]; // handle direction
const u = [Math.SQRT1_2, Math.SQRT1_2]; // head axis
const at = (o, a, b, s = 0, t = 0) => [o[0] + a[0] * s + b[0] * t, o[1] + a[1] * s + b[1] * t];
const E = at(P, d, u, 10.5);
const C = at(E, d, u, 2.2);
const HEAD = polygon(at(C, u, d, -3.6, -2.2), at(C, u, d, 3.6, -2.2), at(C, u, d, 3.6, 2.2), at(C, u, d, -3.6, 2.2));
const CAPS = `${line(...at(C, u, d, -3.6, -3), ...at(C, u, d, -3.6, 3))} ${line(...at(C, u, d, 3.6, -3), ...at(C, u, d, 3.6, 3))}`;
const swing = { origin: P, struck: { rotate: 13 } };

export default registerMorpCon(defineMorpCon({
  name: 'gavel',
  title: 'Moderation',
  category: 'community',
  tier: 'paid',
  tags: ['moderation', 'gavel', 'ruling', 'ban', 'judge', 'decision'],
  states: ['idle', 'struck'],
  duration: 640,
  parts: {
    block: { d: rect(13, 19.5, 8.5, 2, 1) },
    handle: { d: line(...P, ...E), ...swing },
    head: { d: HEAD, ...swing },
    caps: { d: CAPS, ...swing },
    impact: {
      d: 'M 11.5 17.5 L 10 16.5 M 21.5 16.5 L 21.5 14.5',
      opacity: 0, scale: 0.4, origin: [17.5, 19.5], struck: { opacity: 1, scale: 1 },
    },
  },
  timing: {
    handle: { span: 0.45, ease: 'in' }, head: { span: 0.45, ease: 'in' }, caps: { span: 0.45, ease: 'in' },
    impact: { delay: 0.42, span: 0.45, ease: 'outBack' },
  },
  transitions: {
    'struck>idle': { impact: { delay: 0, span: 0.3 }, handle: { span: 0.6, ease: 'out' }, head: { span: 0.6, ease: 'out' }, caps: { span: 0.6, ease: 'out' } },
  },
}));

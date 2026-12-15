/** @mc-source  Approval: pending ↔ approved ↔ rejected — the dashed stamp ring with its waiting dots lands solid around a check, or flips round to an x. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, circle } from '../shapes.js';

const N = 10;
const O = [12, 12];
const dash = (i) => {
  const a = i * 36;
  const solid = arc(12, 12, 9.5, a, a + 36);
  return { d: arc(12, 12, 9.5, a + 10, a + 26), origin: O, approved: { d: solid }, rejected: { d: solid, rotate: 180 } };
};
const dashes = Object.fromEntries(Array.from({ length: N }, (_, i) => [`d${i}`, dash(i)]));
const dot = (x) => ({ d: circle(x, 12, 0.2), origin: [x, 12], approved: { opacity: 0, scale: 0 }, rejected: { opacity: 0, scale: 0 } });
const CHECK = 'M 7.8 12.3 L 10.8 15.3 M 10.8 15.3 L 16.3 9.3';
const CROSS = 'M 8.6 8.6 L 15.4 15.4 M 15.4 8.6 L 8.6 15.4';

const land = (extra) => ({
  ...Object.fromEntries(Object.keys(dashes).map((k) => [k, { span: 0.7, ease: 'outBack', ...extra }])),
  dot1: { span: 0.3 }, dot2: { span: 0.3 }, dot3: { span: 0.3 },
});

export default registerMorpCon(defineMorpCon({
  name: 'approval',
  title: 'Approval',
  category: 'alerts',
  tier: 'paid',
  tags: ['approval', 'approve', 'reject', 'review', 'pending', 'status'],
  states: ['pending', 'approved', 'rejected'],
  duration: 640,
  parts: {
    ...dashes,
    dot1: dot(8.5), dot2: dot(12), dot3: dot(15.5),
    mark: { d: CHECK, origin: O, draw: 0, opacity: 0, approved: { draw: 1, opacity: 1 }, rejected: { d: CROSS, draw: 1, opacity: 1 } },
  },
  timing: { mark: { delay: 0.35, span: 0.6, ease: 'out' } },
  transitions: {
    'pending>approved': { ...land({ pop: -0.12 }), mark: { delay: 0.35, span: 0.6, ease: 'out' } },
    'pending>rejected': { ...land({}), mark: { delay: 0.35, span: 0.6, ease: 'out' } },
    'approved>rejected': { mark: { delay: 0, span: 0.7, ease: 'outBack' } },
    'rejected>approved': { mark: { delay: 0, span: 0.7, ease: 'outBack' } },
  },
}));

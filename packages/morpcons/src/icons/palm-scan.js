/** @mc-source  Palm scan: idle → scanning → verified — a scan line runs over the open hand, then the hand gives way to a check as the brackets snap in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

const corners = {
  tl: { d: 'M 3 8 L 3 5 A 2 2 0 0 1 5 3 L 8 3', dir: [1, 1] },
  tr: { d: 'M 16 3 L 19 3 A 2 2 0 0 1 21 5 L 21 8', dir: [-1, 1] },
  br: { d: 'M 21 16 L 21 19 A 2 2 0 0 1 19 21 L 16 21', dir: [-1, -1] },
  bl: { d: 'M 8 21 L 5 21 A 2 2 0 0 1 3 19 L 3 16', dir: [1, -1] },
};
const cornerParts = Object.fromEntries(Object.entries(corners).map(([k, c]) => [k, { d: c.d }]));
const hand = { origin: [12, 13], scanning: { opacity: 0.4 }, verified: { opacity: 0, scale: 0.6 } };

export default registerMorpCon(defineMorpCon({
  name: 'palm-scan',
  title: 'Palm Scan',
  category: 'identity',
  tier: 'paid',
  tags: ['palm scan', 'palm vein', 'biometric', 'hand', 'verify', 'access'],
  states: ['idle', 'scanning', 'verified'],
  revert: { verified: 1700 },
  duration: 540,
  parts: {
    ...cornerParts,
    palm: { d: 'M 8 8.5 L 8 14.5 A 4.5 4.5 0 0 0 12.5 19 L 13 19 A 4.5 4.5 0 0 0 17.5 14.5 L 17.5 9.5', ...hand },
    f2: { d: line(11.25, 12, 11.25, 6.5), ...hand },
    f3: { d: line(14.5, 12, 14.5, 7), ...hand },
    thumb: { d: line(8, 15, 6, 12.5), ...hand },
    scan: { d: line(5, 12, 19, 12), opacity: 0, scanning: { opacity: 1 } },
    check: { d: poly([7.5, 12.3], [10.6, 15.4], [16.5, 9.2]), draw: 0, verified: { draw: 1 } },
  },
  loops: {
    scanning: (t) => ({ scan: { y: 6 * Math.sin(t / 260) } }),
  },
  transitions: {
    'idle>scanning': { scan: { span: 0.5 } },
    'scanning>verified': {
      scan: { span: 0.3 },
      palm: { span: 0.45, ease: 'in' },
      f2: { span: 0.45, ease: 'in' },
      f3: { span: 0.45, ease: 'in' },
      thumb: { span: 0.45, ease: 'in' },
      check: { delay: 0.35, span: 0.65, ease: 'out' },
      ...Object.fromEntries(Object.keys(corners).map((k) => [k, { delay: 0.5, span: 0.5, pop: 0.08 }])),
    },
    'verified>idle': {
      check: { span: 0.4 },
      palm: { delay: 0.3, span: 0.7, ease: 'outBack' },
      f2: { delay: 0.35, span: 0.65, ease: 'outBack' },
      f3: { delay: 0.4, span: 0.6, ease: 'outBack' },
      thumb: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));

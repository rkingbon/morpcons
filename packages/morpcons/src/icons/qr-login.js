/** @mc-source  QR login: idle → scanned — a scan line sweeps the code, the code gives way to a check and the brackets snap in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const corners = {
  tl: { d: 'M 3 8 L 3 5 A 2 2 0 0 1 5 3 L 8 3', dir: [1, 1] },
  tr: { d: 'M 16 3 L 19 3 A 2 2 0 0 1 21 5 L 21 8', dir: [-1, 1] },
  br: { d: 'M 21 16 L 21 19 A 2 2 0 0 1 19 21 L 16 21', dir: [-1, -1] },
  bl: { d: 'M 8 21 L 5 21 A 2 2 0 0 1 3 19 L 3 16', dir: [1, -1] },
};
const cornerParts = Object.fromEntries(Object.entries(corners).map(([k, c]) => [k, { d: c.d }]));
const code = (x, y) => ({ d: rect(x, y, 3, 3, 1), origin: [12, 12], scanned: { opacity: 0, scale: 0.6 } });

export default registerMorpCon(defineMorpCon({
  name: 'qr-login',
  title: 'QR Login',
  category: 'identity',
  tier: 'paid',
  tags: ['qr login', 'scan to sign in', 'qr code', 'device link', 'pair', 'web login'],
  states: ['idle', 'scanned'],
  revert: { scanned: 1700 },
  duration: 620,
  parts: {
    ...cornerParts,
    q1: code(7, 7),
    q2: code(14, 7),
    q3: code(7, 14),
    q4: { d: circle(15.5, 15.5, 0.6), fill: 1, origin: [12, 12], scanned: { opacity: 0, scale: 0.6 } },
    scan: { d: line(5, 12, 19, 12), opacity: 0, y: -7, scanned: { y: 7 } },
    check: { d: poly([7.5, 12.3], [10.6, 15.4], [16.5, 9.2]), draw: 0, scanned: { draw: 1 } },
  },
  transitions: {
    'idle>scanned': {
      scan: { span: 0.55, flash: 1, ease: 'inOut' },
      q1: { delay: 0.1, span: 0.4 },
      q2: { delay: 0.1, span: 0.4 },
      q3: { delay: 0.25, span: 0.4 },
      q4: { delay: 0.25, span: 0.4 },
      check: { delay: 0.5, span: 0.5, ease: 'out' },
      ...Object.fromEntries(Object.keys(corners).map((k) => [k, { delay: 0.55, span: 0.45, pop: 0.08 }])),
    },
    'scanned>idle': {
      check: { span: 0.4 },
      q1: { delay: 0.3, span: 0.6, ease: 'outBack' },
      q2: { delay: 0.35, span: 0.6, ease: 'outBack' },
      q3: { delay: 0.4, span: 0.6, ease: 'outBack' },
      q4: { delay: 0.4, span: 0.6, ease: 'outBack' },
    },
  },
}));

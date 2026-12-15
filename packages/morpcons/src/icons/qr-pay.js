/** @mc-source  QR Pay: idle → paid — a scan line sweeps down the code, the corner dots drop away and a coin with a check pops in their place. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly, rect } from '../shapes.js';

const finder = (x, y) => ({ d: rect(x, y, 7, 7, 1.5) });
const pip = (x, y) => ({ d: circle(x, y, 1), fill: 1 });
const dot = (x, y, i) => ({ d: circle(x, y, 1), fill: 1, origin: [x, y], paid: { scale: 0, opacity: 0 } });
const dots = [[15, 15], [20, 15], [15, 20], [20, 20]];

export default registerMorpCon(defineMorpCon({
  name: 'qr-pay',
  title: 'QR Pay',
  category: 'money',
  tier: 'paid',
  tags: ['qr pay', 'scan to pay', 'mobile payment', 'wallet', 'code'],
  states: ['idle', 'paid'],
  duration: 640,
  parts: {
    fTL: finder(3, 3), fTR: finder(14, 3), fBL: finder(3, 14),
    pTL: pip(6.5, 6.5), pTR: pip(17.5, 6.5), pBL: pip(6.5, 17.5),
    ...Object.fromEntries(dots.map(([x, y], i) => [`d${i}`, dot(x, y, i)])),
    coin: { d: circle(17.5, 17.5, 4), origin: [17.5, 17.5], scale: 0, opacity: 0, paid: { scale: 1, opacity: 1 } },
    check: { d: poly([15.6, 17.6], [17, 19], [19.4, 16.4]), draw: 0, paid: { draw: 1 } },
    scan: { d: line(2, 3, 22, 3), opacity: 0, paid: { y: 18 } },
  },
  transitions: {
    'idle>paid': {
      scan: { span: 0.55, ease: 'inOut', flash: 1 },
      ...Object.fromEntries(dots.map((_, i) => [`d${i}`, { delay: 0.3 + i * 0.05, span: 0.25 }])),
      coin: { delay: 0.5, span: 0.4, ease: 'outBack' },
      check: { delay: 0.7, span: 0.3, ease: 'out' },
    },
    'paid>idle': {
      scan: { span: 0.01 },
      check: { span: 0.25 },
      coin: { delay: 0.15, span: 0.35, ease: 'in' },
      ...Object.fromEntries(dots.map((_, i) => [`d${i}`, { delay: 0.45 + i * 0.06, span: 0.35, ease: 'outBack' }])),
    },
  },
}));

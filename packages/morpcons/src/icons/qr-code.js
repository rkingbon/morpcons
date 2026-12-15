/** @mc-source  QR Code: idle ↔ scanned — corner brackets close in around the three finder squares and the centre module fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly, rect } from '../shapes.js';

const C = [12, 12];
const bracket = (pts) => ({ d: poly(...pts), origin: C, opacity: 0, scale: 1.35, scanned: { opacity: 1, scale: 1 } });
const dot = (x, y) => ({ d: circle(x, y, 0.35), fill: 1 });

export default registerMorpCon(defineMorpCon({
  name: 'qr-code',
  title: 'QR Code',
  category: 'retail',
  tier: 'free',
  tags: ['qr', 'code', 'scan', 'link', 'mobile'],
  states: ['idle', 'scanned'],
  duration: 600,
  parts: {
    fTL: { d: rect(5.5, 5.5, 4, 4, 1) },
    fTR: { d: rect(14.5, 5.5, 4, 4, 1) },
    fBL: { d: rect(5.5, 14.5, 4, 4, 1) },
    d1: dot(15.6, 15.6),
    d2: dot(18.4, 18.4),
    d3: dot(18.4, 15.6),
    centre: { d: rect(10.75, 10.75, 2.5, 2.5, 0.5), origin: C, scale: 0.45, scanned: { scale: 1, fill: 1 } },
    kTL: bracket([[2.5, 6.5], [2.5, 2.5], [6.5, 2.5]]),
    kTR: bracket([[17.5, 2.5], [21.5, 2.5], [21.5, 6.5]]),
    kBR: bracket([[21.5, 17.5], [21.5, 21.5], [17.5, 21.5]]),
    kBL: bracket([[6.5, 21.5], [2.5, 21.5], [2.5, 17.5]]),
  },
  timing: {
    kTL: { span: 0.6, ease: 'out' },
    kTR: { span: 0.6, ease: 'out' },
    kBR: { span: 0.6, ease: 'out' },
    kBL: { span: 0.6, ease: 'out' },
    centre: { delay: 0.5, span: 0.5, ease: 'outBack' },
  },
  transitions: {
    'scanned>idle': { centre: { delay: 0, span: 0.45 }, kTL: { delay: 0.2, span: 0.6, ease: 'in' }, kTR: { delay: 0.2, span: 0.6, ease: 'in' }, kBR: { delay: 0.2, span: 0.6, ease: 'in' }, kBL: { delay: 0.2, span: 0.6, ease: 'in' } },
  },
}));

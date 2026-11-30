/** @mc-source  Portrait ↔ landscape — the phone turns 90° between two orbiting arrows, which then flip to point back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, circle, rect } from '../shapes.js';

const R = 10;
// two arrows on opposite corners (top-right and bottom-left), like a screen-rotation glyph
const A = [-76, -24];
const B = [104, 156];
const H = 2.4;

const cw = { landscape: { draw: 0, opacity: 0 } };
const ccw = { draw: 0, opacity: 0, landscape: { draw: 1, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'rotate-device',
  title: 'Rotate Device',
  category: 'hardware',
  tier: 'paid',
  tags: ['rotate', 'orientation', 'portrait', 'landscape', 'phone', 'screen rotation', 'device', 'turn'],
  states: ['portrait', 'landscape'],
  duration: 600,
  parts: {
    phone: { d: rect(8.5, 5, 7, 14, 2.5), landscape: { rotate: 90 } },
    home: { d: circle(12, 16.5, 0.3), fill: 1, landscape: { rotate: 90 } },
    arcA: { d: arc(12, 12, R, A[0], A[1]) },
    arcB: { d: arc(12, 12, R, B[0], B[1]) },
    headA: { d: arcHead(12, 12, R, A[1], H), ...cw },
    headB: { d: arcHead(12, 12, R, B[1], H), ...cw },
    headA2: { d: arcHead(12, 12, R, A[0], -H), ...ccw },
    headB2: { d: arcHead(12, 12, R, B[0], -H), ...ccw },
  },
  timing: {
    phone: { ease: 'outBack' },
    home: { ease: 'outBack' },
    headA: { span: 0.35 },
    headB: { span: 0.35 },
    headA2: { span: 0.35 },
    headB2: { span: 0.35 },
  },
  transitions: {
    'portrait>landscape': {
      headA2: { delay: 0.65, span: 0.35, ease: 'out' },
      headB2: { delay: 0.65, span: 0.35, ease: 'out' },
      arcA: { pop: 0.08 },
      arcB: { pop: 0.08 },
    },
    'landscape>portrait': {
      headA: { delay: 0.65, span: 0.35, ease: 'out' },
      headB: { delay: 0.65, span: 0.35, ease: 'out' },
      arcA: { pop: 0.08 },
      arcB: { pop: 0.08 },
    },
  },
}));

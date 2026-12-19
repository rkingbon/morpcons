/** @mc-source  Waiting Line: waiting ↔ next — the line shuffles forward and the front person steps out to be served. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const head = (cx) => circle(cx, 7, 1.9);
const body = (cx) => `M ${cx - 1.6} 19.5 L ${cx - 1.6} 13.6 A 1.6 1.6 0 0 1 ${cx + 1.6} 13.6 L ${cx + 1.6} 19.5`;
const fwd = { next: { x: 1.3 } };

export default registerMorpCon(defineMorpCon({
  name: 'waiting-line',
  title: 'Waiting Line',
  category: 'people',
  tier: 'paid',
  tags: ['queue', 'line', 'waiting', 'next', 'turn', 'order'],
  states: ['waiting', 'next'],
  duration: 640,
  parts: {
    headC: { d: head(3.3), ...fwd },
    bodyC: { d: body(3.3), ...fwd },
    headB: { d: head(9.6), ...fwd },
    bodyB: { d: body(9.6), ...fwd },
    headA: { d: head(15.9), next: { x: 3.3, fill: 1 } },
    bodyA: { d: body(15.9), next: { x: 3.3 } },
  },
  timing: {
    headA: { span: 0.6, ease: 'outBack', hop: 1.5 }, bodyA: { span: 0.6, ease: 'outBack', hop: 1.5 },
    headB: { delay: 0.25, span: 0.6 }, bodyB: { delay: 0.25, span: 0.6 },
    headC: { delay: 0.4, span: 0.6 }, bodyC: { delay: 0.4, span: 0.6 },
  },
}));

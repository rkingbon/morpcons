/** @mc-source  Waitlist: waiting ↔ approved — the person at the front steps out, the one at the end moves up to the front and a check lands where they stood. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, poly } from '../shapes.js';

const head = (x) => circle(x, 9, 2.75);
const body = (x) => `M ${x - 4} 20 L ${x - 4} 18.5 A 3 3 0 0 1 ${x - 1} 15.5 L ${x + 1} 15.5 A 3 3 0 0 1 ${x + 4} 18.5 L ${x + 4} 20`;
const SHIFT = 11;

export default registerMorpCon(defineMorpCon({
  name: 'waitlist',
  title: 'Waitlist',
  category: 'identity',
  tier: 'paid',
  tags: ['waitlist', 'queue', 'early access', 'beta', 'approval', 'signup'],
  states: ['waiting', 'approved'],
  duration: 640,
  parts: {
    // the person at the front of the queue
    frontHead: { d: head(6.5), approved: { x: -4, opacity: 0 } },
    frontBody: { d: body(6.5), approved: { x: -4, opacity: 0 } },
    // you, at the end of the queue
    youHead: { d: head(17.5), approved: { x: -SHIFT } },
    youBody: { d: body(17.5), approved: { x: -SHIFT } },
    check: { d: poly([14.5, 12], [17, 14.5], [21.5, 9.5]), draw: 0, approved: { draw: 1 } },
  },
  transitions: {
    'waiting>approved': {
      frontHead: { span: 0.4, ease: 'in' },
      frontBody: { span: 0.4, ease: 'in' },
      youHead: { delay: 0.15, span: 0.55, ease: 'inOut', hop: 1.5 },
      youBody: { delay: 0.15, span: 0.55, ease: 'inOut', hop: 1.5 },
      check: { delay: 0.6, span: 0.4, ease: 'out', pop: 0.15 },
    },
    'approved>waiting': {
      check: { span: 0.35, ease: 'in' },
      youHead: { delay: 0.2, span: 0.55, ease: 'inOut' },
      youBody: { delay: 0.2, span: 0.55, ease: 'inOut' },
      frontHead: { delay: 0.55, span: 0.45, ease: 'out' },
      frontBody: { delay: 0.55, span: 0.45, ease: 'out' },
    },
  },
}));

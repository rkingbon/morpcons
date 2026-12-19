/** @mc-source  Pair: solo ↔ paired — the person steps aside, a second person slides in beside them and their hands join. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const torso = (cx) => `M ${cx - 3.5} 21 L ${cx - 3.5} 16 A 3.5 3.5 0 0 1 ${cx + 3.5} 16 L ${cx + 3.5} 21`;
const slide = { x: 5, opacity: 0, paired: { x: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'pair',
  title: 'Pair',
  category: 'people',
  tier: 'paid',
  tags: ['pair', 'buddy', 'partner', 'pairing', 'mentor', 'duo'],
  states: ['solo', 'paired'],
  duration: 680,
  parts: {
    headA: { d: circle(12, 7, 3), paired: { d: circle(6, 7, 3) } },
    bodyA: { d: torso(12), paired: { d: torso(6) } },
    headB: { d: circle(18, 7, 3), ...slide },
    bodyB: { d: torso(18), ...slide },
    link: { d: line(9.5, 17.5, 14.5, 17.5), draw: 0, paired: { draw: 1 } },
  },
  timing: {
    headA: { span: 0.5 }, bodyA: { span: 0.5 },
    headB: { delay: 0.2, span: 0.55, ease: 'out' }, bodyB: { delay: 0.2, span: 0.55, ease: 'out' },
    link: { delay: 0.7, span: 0.3, ease: 'out' },
  },
  transitions: {
    'paired>solo': {
      link: { delay: 0, span: 0.25 },
      headB: { delay: 0.2, span: 0.5, ease: 'in' }, bodyB: { delay: 0.2, span: 0.5, ease: 'in' },
      headA: { delay: 0.5, span: 0.5 }, bodyA: { delay: 0.5, span: 0.5 },
    },
  },
}));

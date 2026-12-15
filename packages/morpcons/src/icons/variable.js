/** @mc-source  Variable: idle ↔ assigned — the x steps aside inside its parentheses and an equals sign slides in after it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const parenL = 'M 8 20.5 C 5.5 18.5 4 15.5 4 12 C 4 8.5 5.5 5.5 8 3.5';
const parenR = 'M 16 20.5 C 18.5 18.5 20 15.5 20 12 C 20 8.5 18.5 5.5 16 3.5';

export default registerMorpCon(defineMorpCon({
  name: 'variable',
  title: 'Variable',
  category: 'developer',
  tier: 'paid',
  tags: ['variable', 'var', 'value', 'assign', 'parameter', 'code'],
  states: ['idle', 'assigned'],
  duration: 520,
  parts: {
    left: { d: parenL },
    right: { d: parenR },
    x0: { d: line(9.5, 9.5, 14.5, 14.5), assigned: { d: line(7.5, 10, 11, 13.5) } },
    x1: { d: line(14.5, 9.5, 9.5, 14.5), assigned: { d: line(11, 10, 7.5, 13.5) } },
    eq0: { d: line(13.5, 10.25, 16.5, 10.25), x: 2.5, opacity: 0, assigned: { x: 0, opacity: 1 } },
    eq1: { d: line(13.5, 13.25, 16.5, 13.25), x: 2.5, opacity: 0, assigned: { x: 0, opacity: 1 } },
  },
  transitions: {
    'idle>assigned': {
      x0: { span: 0.6 }, x1: { span: 0.6 },
      eq0: { delay: 0.35, span: 0.55, ease: 'out' }, eq1: { delay: 0.45, span: 0.55, ease: 'out' },
    },
    'assigned>idle': { eq0: { span: 0.4 }, eq1: { span: 0.4 }, x0: { delay: 0.25, span: 0.75, ease: 'outBack' }, x1: { delay: 0.25, span: 0.75, ease: 'outBack' } },
  },
}));

/** @mc-source  Sign up: idle → registered — the blank form lines write themselves in and the plus turns into a check. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const P = [18.5, 17];
const gone = { rotate: 90, scale: 0.3, opacity: 0 };
const BLANK = 0.3;

export default registerMorpCon(defineMorpCon({
  name: 'sign-up',
  title: 'Sign Up',
  category: 'identity',
  tier: 'free',
  tags: ['sign up', 'register', 'create account', 'join', 'onboarding', 'form'],
  states: ['idle', 'registered'],
  revert: { registered: 1700 },
  duration: 560,
  parts: {
    form: { d: rect(3, 3, 11, 18, 2.5) },
    l1: { d: line(6.5, 8, 10.5, 8), draw: BLANK, registered: { draw: 1 } },
    l2: { d: line(6.5, 12, 10.5, 12), draw: BLANK, registered: { draw: 1 } },
    l3: { d: line(6.5, 16, 9, 16), draw: BLANK, registered: { draw: 1 } },
    plusV: { d: line(18.5, 14, 18.5, 20), origin: P, registered: gone },
    plusH: { d: line(15.5, 17, 21.5, 17), origin: P, registered: gone },
    check: { d: poly([15.5, 17], [17.5, 19], [21.5, 14.5]), origin: P, draw: 0, registered: { draw: 1 } },
  },
  transitions: {
    'idle>registered': {
      l1: { span: 0.4, ease: 'out' },
      l2: { delay: 0.15, span: 0.4, ease: 'out' },
      l3: { delay: 0.3, span: 0.4, ease: 'out' },
      plusV: { delay: 0.2, span: 0.4, ease: 'in' },
      plusH: { delay: 0.2, span: 0.4, ease: 'in' },
      check: { delay: 0.5, span: 0.5, ease: 'out', pop: 0.2 },
    },
    'registered>idle': {
      check: { span: 0.35 },
      l1: { span: 0.5 },
      l2: { span: 0.5 },
      l3: { span: 0.5 },
      plusV: { delay: 0.3, span: 0.7, ease: 'outBack' },
      plusH: { delay: 0.35, span: 0.65, ease: 'outBack' },
    },
  },
}));

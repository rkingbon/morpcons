/** @mc-source  Regex: idle ↔ matched — the asterisk spins a third of a turn and an underline sweeps across the match. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polar } from '../shapes.js';

const C = [15.5, 8.5];
const arm = (deg) => {
  const [x1, y1] = polar(...C, 4.5, deg);
  const [x2, y2] = polar(...C, 4.5, deg + 180);
  return line(x1, y1, x2, y2);
};

export default registerMorpCon(defineMorpCon({
  name: 'regex',
  title: 'Regex',
  category: 'developer',
  tier: 'paid',
  tags: ['regex', 'regular expression', 'pattern', 'match', 'search', 'code'],
  states: ['idle', 'matched'],
  duration: 600,
  parts: {
    dot: { d: circle(6, 16, 1.5), origin: [6, 16], fill: 1 },
    a0: { d: arm(90), origin: C, matched: { rotate: 120 } },
    a1: { d: arm(30), origin: C, matched: { rotate: 120 } },
    a2: { d: arm(150), origin: C, matched: { rotate: 120 } },
    under: { d: line(3.5, 21, 20.5, 21), draw: 0, matched: { draw: 1 } },
  },
  transitions: {
    'idle>matched': {
      a0: { span: 0.7, ease: 'outBack' }, a1: { span: 0.7, ease: 'outBack' }, a2: { span: 0.7, ease: 'outBack' },
      dot: { span: 0.4, pop: 0.3 },
      under: { delay: 0.3, span: 0.7, ease: 'out' },
    },
    'matched>idle': { under: { span: 0.5 }, a0: { delay: 0.2, span: 0.8 }, a1: { delay: 0.2, span: 0.8 }, a2: { delay: 0.2, span: 0.8 } },
  },
}));

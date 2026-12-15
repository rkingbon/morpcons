/** @mc-source  Operators: plus ↔ minus ↔ multiply ↔ divide — a highlight frame hops around the 2×2 grid of signs, pulsing the active one. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const S = 1.9;
const Q = { plus: [7, 7], minus: [17, 7], multiply: [7, 17], divide: [17, 17] };
const STATES = Object.keys(Q);
const sign = (key) => {
  const on = {};
  for (const s of STATES) on[s] = { scale: 1, opacity: s === key ? 1 : 0.45 };
  return { origin: Q[key], ...on.plus, ...on };
};
const frame = {};
for (const s of STATES) frame[s] = { x: Q[s][0] - 7, y: Q[s][1] - 7 };

export default registerMorpCon(defineMorpCon({
  name: 'operators',
  title: 'Operators',
  category: 'math',
  tier: 'paid',
  tags: ['operators', 'arithmetic', 'math', 'symbols', 'calculate'],
  states: STATES,
  duration: 560,
  parts: {
    frame: { d: rect(2, 2, 10, 10, 3), ...frame },
    plusH: { d: line(7 - S, 7, 7 + S, 7), ...sign('plus') },
    plusV: { d: line(7, 7 - S, 7, 7 + S), ...sign('plus') },
    minus: { d: line(17 - S, 7, 17 + S, 7), ...sign('minus') },
    mulA: { d: line(7 - 1.35, 17 - 1.35, 7 + 1.35, 17 + 1.35), ...sign('multiply') },
    mulB: { d: line(7 + 1.35, 17 - 1.35, 7 - 1.35, 17 + 1.35), ...sign('multiply') },
    divBar: { d: line(17 - S, 17, 17 + S, 17), ...sign('divide') },
    divTop: { d: circle(17, 14.4, 0.2), fill: 1, ...sign('divide') },
    divBot: { d: circle(17, 19.6, 0.2), fill: 1, ...sign('divide') },
  },
  timing: {
    frame: { span: 0.6, ease: 'outBack' },
    plusH: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    plusV: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    minus: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    mulA: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    mulB: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    divBar: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    divTop: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
    divBot: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.3 },
  },
}));

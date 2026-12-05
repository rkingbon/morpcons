/** @mc-source  Cash Flow: in ↔ out — both arrows beside the coin swing round, from flowing into it to flowing out of it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'cashflow',
  title: 'Cash Flow',
  category: 'money',
  tier: 'paid',
  tags: ['cash flow', 'income', 'expenses', 'in out', 'flow'],
  states: ['in', 'out'],
  duration: 560,
  parts: {
    coin: { d: circle(7.5, 12, 5) },
    mark: { d: line(7.5, 10, 7.5, 14), origin: [7.5, 12], out: { rotate: 180 } },
    shaftT: { d: line(15, 8, 21.5, 8) },
    headT: { d: poly([17.5, 5.5], [15, 8], [17.5, 10.5]), out: { d: poly([19, 5.5], [21.5, 8], [19, 10.5]) } },
    shaftB: { d: line(15, 16, 21.5, 16) },
    headB: { d: poly([17.5, 13.5], [15, 16], [17.5, 18.5]), out: { d: poly([19, 13.5], [21.5, 16], [19, 18.5]) } },
  },
  transitions: {
    'in>out': { headT: { span: 0.6, ease: 'outBack' }, headB: { delay: 0.12, span: 0.6, ease: 'outBack' }, mark: { span: 0.8 }, coin: { delay: 0.5, span: 0.5, pop: 0.08 } },
    'out>in': { headT: { span: 0.6, ease: 'outBack' }, headB: { delay: 0.12, span: 0.6, ease: 'outBack' }, mark: { span: 0.8 }, coin: { delay: 0.5, span: 0.5, pop: 0.08 } },
  },
}));

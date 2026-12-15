/** @mc-source  Cash Register: closed ↔ open — the drawer slides out with a bounce and the display flips up to show the total. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const key = (x) => ({ d: circle(x, 13, 0.35), fill: 1 });
const out = { open: { y: 2 } };

export default registerMorpCon(defineMorpCon({
  name: 'cash-register',
  title: 'Cash Register',
  category: 'retail',
  tier: 'paid',
  tags: ['cash register', 'till', 'checkout', 'cashier', 'sale'],
  states: ['closed', 'open'],
  duration: 680,
  parts: {
    display: { d: rect(12, 6.5, 7.5, 1, 0.5), open: { d: rect(12, 2.5, 7.5, 5, 1) } },
    total: { d: line(14.25, 5, 17.25, 5), opacity: 0, draw: 0, y: 2.5, open: { opacity: 1, draw: 1, y: 0 } },
    stem: { d: line(15.75, 7.5, 15.75, 10) },
    body: { d: rect(3.5, 10, 17, 6, 1.5) },
    k1: key(7), k2: key(10), k3: key(13), k4: key(16.5),
    drawer: { d: rect(2.5, 16, 19, 4, 1), ...out, open: { d: rect(2, 16, 20, 3.8, 1), y: 2 } },
    pull: { d: line(10.5, 18, 13.5, 18), ...out },
  },
  timing: {
    drawer: { span: 0.7, ease: 'outBack' },
    pull: { span: 0.7, ease: 'outBack' },
    display: { delay: 0.3, span: 0.6, ease: 'outBack' },
    total: { delay: 0.45, span: 0.55, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { display: { delay: 0, span: 0.5, ease: 'inOut' }, total: { delay: 0, span: 0.35, ease: 'in' }, drawer: { delay: 0.25, span: 0.6, ease: 'inOut' }, pull: { delay: 0.25, span: 0.6, ease: 'inOut' } },
  },
}));

/** @mc-source  Filing Cabinet: closed ↔ open — the top drawer slides out toward you with folder tabs peeking up behind it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const DRAWER = rect(2.5, 7.5, 19, 6.5, 1.5);

export default registerMorpCon(defineMorpCon({
  name: 'filing-cabinet',
  title: 'Filing Cabinet',
  category: 'documents',
  tier: 'paid',
  tags: ['filing cabinet', 'drawer', 'records', 'storage', 'office'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    m: { role: 'mask', d: DRAWER, fill: 1, maskWidth: 2.4, opacity: 0, open: { opacity: 1 } },
    body: { d: rect(4, 2.5, 16, 19, 2), mask: 'm' },
    div1: { d: line(4, 8.8, 20, 8.8), mask: 'm' },
    div2: { d: line(4, 15.2, 20, 15.2) },
    tabs: { d: 'M 7 8 L 7 5.5 L 10.5 5.5 L 10.5 7 M 13 8 L 13 5.5 L 17 5.5 L 17 7', draw: 0, open: { draw: 1 } },
    drawer: { d: rect(4, 2.5, 16, 6.3, 1.5), open: { d: DRAWER } },
    h1: { d: line(10, 5.6, 14, 5.6), open: { d: line(9.5, 10.75, 14.5, 10.75) } },
    h3: { d: line(10, 18.4, 14, 18.4) },
    h2: { d: line(10, 12, 14, 12), mask: 'm' },
  },
  timing: { drawer: { ease: 'outBack' }, h1: { ease: 'outBack' }, m: { span: 0.3 } },
  transitions: {
    'closed>open': { tabs: { delay: 0.45, span: 0.55, ease: 'out' } },
    'open>closed': { tabs: { span: 0.3 }, m: { delay: 0.7, span: 0.3 } },
  },
}));

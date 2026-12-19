/** @mc-source  Online Store: closed ↔ open — a striped awning unrolls down from the top of the laptop screen into scallops. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Awning hanging from the screen's top edge: flat (b = 0) when rolled, scalloped when open.
function awning(y, b) {
  const w = 16 / 3;
  let d = `M 4 4 L 20 4 L 20 ${y}`;
  for (let i = 0; i < 3; i++) {
    const x0 = 20 - i * w;
    d += ` C ${f(x0 - 0.3)} ${f(y + b * 1.33)} ${f(x0 - w + 0.3)} ${f(y + b * 1.33)} ${f(x0 - w)} ${y}`;
  }
  return d + ' Z';
}

export default registerMorpCon(defineMorpCon({
  name: 'online-store',
  title: 'Online Store',
  category: 'retail',
  tier: 'paid',
  tags: ['online store', 'ecommerce', 'web shop', 'storefront', 'sell online'],
  states: ['closed', 'open'],
  duration: 680,
  parts: {
    screen: { d: rect(4, 4, 16, 12, 1.5) },
    base: { d: 'M 2 19.5 L 22 19.5' },
    awning: { d: awning(4.5, 0), opacity: 0, open: { d: awning(8.5, 1.4), opacity: 1 } },
    s1: { d: line(9.33, 4, 9.33, 4.5), opacity: 0, open: { d: line(9.33, 4, 9.33, 8.5), opacity: 1 } },
    s2: { d: line(14.67, 4, 14.67, 4.5), opacity: 0, open: { d: line(14.67, 4, 14.67, 8.5), opacity: 1 } },
  },
  timing: {
    awning: { span: 0.8, ease: 'outBack' }, s1: { span: 0.8, ease: 'outBack' }, s2: { span: 0.8, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { awning: { span: 0.6, ease: 'inOut' }, s1: { span: 0.6, ease: 'inOut' }, s2: { span: 0.6, ease: 'inOut' } },
  },
}));

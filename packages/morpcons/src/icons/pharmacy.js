/** @mc-source  Pharmacy: closed ↔ open — the shutter rolls up, the awning drops into scallops and the cross sign pops on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Awning: flat bar when rolled up (b = 0), scalloped valance when open.
function awning(y, b) {
  const w = 4.5;
  let d = `M 3 ${y} L 3 4 L 21 4 L 21 ${y}`;
  for (let i = 0; i < 4; i++) {
    const x0 = 21 - i * w;
    d += ` C ${f(x0 - 0.3)} ${f(y + b * 1.33)} ${f(x0 - w + 0.3)} ${f(y + b * 1.33)} ${f(x0 - w)} ${y}`;
  }
  return d + ' Z';
}

export default registerMorpCon(defineMorpCon({
  name: 'pharmacy',
  title: 'Pharmacy',
  category: 'health',
  tier: 'paid',
  tags: ['pharmacy', 'drugstore', 'chemist', 'medicine', 'store'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    awning: { d: awning(7, 0), open: { d: awning(8.5, 1.6) } },
    div1: { d: line(7.5, 4, 7.5, 7), open: { d: line(7.5, 4, 7.5, 8.5) } },
    div2: { d: line(12, 4, 12, 7), open: { d: line(12, 4, 12, 8.5) } },
    div3: { d: line(16.5, 4, 16.5, 7), open: { d: line(16.5, 4, 16.5, 8.5) } },
    walls: {
      d: 'M 5 7 L 5 19.5 A 1.5 1.5 0 0 0 6.5 21 L 17.5 21 A 1.5 1.5 0 0 0 19 19.5 L 19 7',
      open: { d: 'M 5 11 L 5 19.5 A 1.5 1.5 0 0 0 6.5 21 L 17.5 21 A 1.5 1.5 0 0 0 19 19.5 L 19 11' },
    },
    shutter1: { d: line(8.5, 12, 15.5, 12), open: { draw: 0, y: -2 } },
    shutter2: { d: line(8.5, 15, 15.5, 15), open: { draw: 0, y: -2 } },
    shutter3: { d: line(8.5, 18, 15.5, 18), open: { draw: 0, y: -2 } },
    crossV: { d: line(12, 13.5, 12, 18.5), origin: [12, 16], scale: 0, open: { scale: 1 } },
    crossH: { d: line(9.5, 16, 14.5, 16), origin: [12, 16], scale: 0, open: { scale: 1 } },
  },
  transitions: {
    'closed>open': {
      shutter1: { span: 0.35 }, shutter2: { delay: 0.08, span: 0.35 }, shutter3: { delay: 0.16, span: 0.35 },
      awning: { delay: 0.2, span: 0.8, ease: 'outBack' }, div1: { delay: 0.2, span: 0.8, ease: 'outBack' },
      div2: { delay: 0.2, span: 0.8, ease: 'outBack' }, div3: { delay: 0.2, span: 0.8, ease: 'outBack' },
      walls: { delay: 0.2, span: 0.8, ease: 'outBack' },
      crossV: { delay: 0.5, span: 0.5, ease: 'outBack', pop: 0.15 }, crossH: { delay: 0.5, span: 0.5, ease: 'outBack' },
    },
    'open>closed': {
      crossV: { span: 0.35 }, crossH: { span: 0.35 },
      awning: { span: 0.6 }, div1: { span: 0.6 }, div2: { span: 0.6 }, div3: { span: 0.6 }, walls: { span: 0.6 },
      shutter1: { delay: 0.4, span: 0.4 }, shutter2: { delay: 0.5, span: 0.4 }, shutter3: { delay: 0.6, span: 0.4 },
    },
  },
}));

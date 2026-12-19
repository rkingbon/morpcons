/** @mc-source  Fitting Room: open ↔ occupied — the curtain slides across its rail to close the booth and a pair of feet shows beneath it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const f = (n) => Math.round(n * 1000) / 1000;
// Curtain from x = 3 to 3 + w, hanging off the rail with a scalloped hem.
function curtain(w) {
  const s = w / 3;
  let d = `M 3 3 L ${f(3 + w)} 3 L ${f(3 + w)} 17.5`;
  for (let i = 0; i < 3; i++) {
    const x0 = 3 + w - i * s;
    d += ` Q ${f(x0 - s / 2)} 19 ${f(x0 - s)} 17.5`;
  }
  return d + ' Z';
}
const fold = (k, w) => line(3 + (w * k) / 3, 3, 3 + (w * k) / 3, 17.5);
const feet = { opacity: 0, y: 1, occupied: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'fitting-room',
  title: 'Fitting Room',
  category: 'retail',
  tier: 'paid',
  tags: ['fitting room', 'changing room', 'try on', 'booth', 'clothes'],
  states: ['open', 'occupied'],
  duration: 760,
  parts: {
    frame: { d: 'M 3 21 L 3 3 L 21 3 L 21 21' },
    curtain: { d: curtain(4.5), occupied: { d: curtain(18) } },
    fold1: { d: fold(1, 4.5), occupied: { d: fold(1, 18) } },
    fold2: { d: fold(2, 4.5), occupied: { d: fold(2, 18) } },
    feetL: { d: line(9, 21, 11, 21), ...feet },
    feetR: { d: line(13, 21, 15, 21), ...feet },
  },
  timing: {
    curtain: { span: 0.7, ease: 'out' }, fold1: { span: 0.7, ease: 'out' }, fold2: { span: 0.7, ease: 'out' },
    feetL: { delay: 0.6, span: 0.4 }, feetR: { delay: 0.65, span: 0.35 },
  },
  transitions: {
    'occupied>open': {
      feetL: { delay: 0, span: 0.25 }, feetR: { delay: 0, span: 0.25 },
      curtain: { delay: 0.2, span: 0.8, ease: 'inOut' }, fold1: { delay: 0.2, span: 0.8, ease: 'inOut' }, fold2: { delay: 0.2, span: 0.8, ease: 'inOut' },
    },
  },
}));

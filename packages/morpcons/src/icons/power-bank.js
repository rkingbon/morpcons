/** @mc-source  Power Bank: low ↔ full — the level bars light one by one from the bottom up, and the charge bolt fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const ys = [18, 15, 12, 9];
const bars = {};
ys.forEach((y, i) => {
  const part = { d: line(9.5, y, 14.5, y), origin: [12, y] };
  Object.assign(part, i < 1 ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 });
  part.full = { scale: 1, opacity: 1 };
  bars[`l${i}`] = part;
});
const barKeys = Object.keys(bars);

export default registerMorpCon(defineMorpCon({
  name: 'power-bank',
  title: 'Power Bank',
  category: 'hardware',
  tier: 'free',
  tags: ['power bank', 'portable charger', 'battery pack', 'charge', 'travel', 'usb'],
  states: ['low', 'full'],
  duration: 560,
  parts: {
    body: { d: rect(6, 3.5, 12, 18, 3) },
    port: { d: line(10.5, 2, 13.5, 2) },
    ...bars,
  },
  transitions: {
    'low>full': Object.fromEntries(barKeys.map((k, i) => [k, { delay: Math.max(0, i - 1) * 0.22, span: 0.34, ease: 'outBack' }])),
    'full>low': Object.fromEntries(barKeys.map((k, i) => [k, { delay: (3 - i) * 0.15, span: 0.4, ease: 'in' }])),
  },
}));

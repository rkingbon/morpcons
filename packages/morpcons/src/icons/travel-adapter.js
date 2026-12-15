/** @mc-source  Travel Adapter: unplugged ↔ plugged — the plug slides its prongs into the adapter, a spark flashes at the joint and the power light comes on. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect, sparkle } from '../shapes.js';

const slide = { plugged: { x: 3.5 } };
const PLUG = ['plug', 'prongs', 'cord'];

export default registerMorpCon(defineMorpCon({
  name: 'travel-adapter',
  title: 'Travel Adapter',
  category: 'trips',
  tier: 'paid',
  tags: ['adapter', 'plug', 'travel', 'power', 'socket', 'abroad'],
  states: ['unplugged', 'plugged'],
  duration: 560,
  parts: {
    // The adapter's body hides the prongs once they're inside it.
    inside: { role: 'mask', d: rect(12.5, 6, 9, 12, 2), fill: 1 },
    adapter: { d: rect(12.5, 6, 9, 12, 2) },
    pins: { d: `${line(15, 18, 15, 21)} ${line(19, 18, 19, 21)}` },
    led: { d: circle(18.5, 9.5, 0.8), fill: 0, plugged: { fill: 1 } },
    plug: { d: rect(4, 9, 5, 6, 1.5), ...slide },
    prongs: { d: `${line(9, 10.5, 11.5, 10.5)} ${line(9, 13.5, 11.5, 13.5)}`, mask: 'inside', ...slide },
    cord: { d: 'M 6.5 15 L 6.5 21', ...slide },
    spark: { d: sparkle(12, 4.2, 2, 0.55), fill: 1, origin: [12, 4.2], scale: 0, opacity: 0, plugged: { scale: 1, opacity: 0 } },
  },
  transitions: {
    'unplugged>plugged': {
      ...Object.fromEntries(PLUG.map((k) => [k, { span: 0.5, ease: 'in' }])),
      spark: { delay: 0.45, span: 0.5, pop: 1, flash: 1 },
      led: { delay: 0.55, span: 0.3, pop: 0.4 },
    },
    'plugged>unplugged': { led: { span: 0.3 }, ...Object.fromEntries(PLUG.map((k) => [k, { delay: 0.2, span: 0.6, ease: 'outBack' }])) },
  },
}));

/** @mc-source  Store: closed → open — the shutter rolls up, the awning drops its scalloped edge and the door appears. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, line, poly, rect } from '../shapes.js';

// Awning: a flat roll when closed, a scalloped edge when open. 11 points.
const awning = (dip) => blob([
  [3.6, 3.6, 0.3], [20.4, 3.6, 0.3], [21, 8.2, 0.2],
  [19, 8.2 + dip, 0.9], [16.5, 8.2, 0], [14.25, 8.2 + dip, 0.9], [12, 8.2, 0], [9.75, 8.2 + dip, 0.9], [7.5, 8.2, 0], [5, 8.2 + dip, 0.9],
  [3, 8.2, 0.2],
]);

export default registerMorpCon(defineMorpCon({
  name: 'store-open',
  title: 'Store Open',
  category: 'commerce',
  tier: 'paid',
  tags: ['store', 'shop', 'storefront', 'open', 'closed', 'business', 'market', 'retail'],
  states: ['closed', 'open'],
  duration: 700,
  parts: {
    walls: { d: poly([4.4, 10.8], [4.4, 20.6], [19.6, 20.6], [19.6, 10.8]) },
    awning: { d: awning(0), open: { d: awning(2.2) } },
    shutter: { d: rect(7, 10.8, 10, 9.8, 0.6), open: { d: rect(7, 8.2, 10, 0.01, 0) } },
    slatA: { d: line(7, 14, 17, 14), open: { y: -5.8, opacity: 0 } },
    slatB: { d: line(7, 17.3, 17, 17.3), open: { y: -9.1, opacity: 0 } },
    door: { d: poly([9.6, 20.6], [9.6, 14.4], [14.4, 14.4], [14.4, 20.6]), draw: 0, open: { draw: 1 } },
  },
  transitions: {
    'closed>open': {
      slatB: { span: 0.55, ease: 'inOut' },
      slatA: { span: 0.5, ease: 'inOut' },
      shutter: { span: 0.55, ease: 'inOut' },
      awning: { delay: 0.4, span: 0.6, ease: 'spring' },
      door: { delay: 0.55, span: 0.45, ease: 'out' },
    },
    'open>closed': {
      door: { span: 0.3 },
      awning: { span: 0.4 },
      shutter: { delay: 0.3, span: 0.7, ease: 'out' },
      slatA: { delay: 0.35, span: 0.55, ease: 'out' },
      slatB: { delay: 0.4, span: 0.6, ease: 'out' },
    },
  },
}));

/** @mc-source  Warehouse: closed ↔ open — the roll-up door winds up into a bundle under the lintel, revealing a box inside. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const cut = { mask: 'door' };

export default registerMorpCon(defineMorpCon({
  name: 'warehouse',
  title: 'Warehouse',
  category: 'shipping',
  tier: 'free',
  tags: ['warehouse', 'storage', 'depot', 'fulfillment', 'distribution'],
  states: ['closed', 'open'],
  duration: 560,
  parts: {
    // The shutter area hides the box; it shrinks to the rolled bundle when open.
    door: { role: 'mask', d: rect(7, 12, 10, 9), fill: 1, open: { d: rect(7, 12, 10, 1.6) } },
    body: { d: poly([3, 21], [3, 9], [12, 4], [21, 9], [21, 21]) },
    frame: { d: poly([7, 21], [7, 12], [17, 12], [17, 21]) },
    slat1: { d: line(7, 15, 17, 15), open: { d: line(7, 14, 17, 14) } },
    slat2: { d: line(7, 18, 17, 18), open: { d: line(7, 14, 17, 14), opacity: 0 } },
    box: { d: rect(9.5, 16.5, 5, 4.5, 0.6), ...cut },
    tape: { d: line(12, 16.5, 12, 18.2), ...cut },
  },
  transitions: {
    'closed>open': {
      door: { span: 0.75, ease: 'inOut' }, slat1: { span: 0.75 }, slat2: { span: 0.75 },
      box: { delay: 0.6, span: 0.4, hop: 0.8 }, tape: { delay: 0.6, span: 0.4, hop: 0.8 },
    },
    'open>closed': { door: { span: 0.8, ease: 'out' }, slat1: { span: 0.8, ease: 'out' }, slat2: { span: 0.8, ease: 'out' } },
  },
}));

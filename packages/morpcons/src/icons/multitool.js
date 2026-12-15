/** @mc-source  Multitool: closed ↔ open — a knife blade and a flat driver fan out of the handle around its pivot. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, polygon, rect } from '../shapes.js';

const P = [6, 16];
const [px, py] = P;
// both tools are drawn folded along the handle, then rotated out around the pivot
const knife = polygon([px + 2, py - 1.6], [px + 10.5, py - 1.6], [px + 12.5, py + 0.8], [px + 2, py + 0.8]);
const driver = line(px + 2, py, px + 10.5, py);

export default registerMorpCon(defineMorpCon({
  name: 'multitool',
  title: 'Multitool',
  category: 'workshop',
  tier: 'paid',
  tags: ['multitool', 'swiss', 'army', 'knife'],
  states: ['closed', 'open'],
  duration: 600,
  parts: {
    knife: { d: knife, origin: P, opacity: 0, open: { rotate: -38, opacity: 1 } },
    driver: { d: driver, origin: P, opacity: 0, open: { rotate: -82, opacity: 1 } },
    body: { d: rect(3, 13, 16, 6, 3) },
    pivot: { d: circle(px, py, 0.6), fill: 1 },
  },
  transitions: {
    'closed>open': {
      knife: { span: 0.75, ease: 'outBack' },
      driver: { delay: 0.2, span: 0.8, ease: 'outBack' },
    },
    'open>closed': { driver: { span: 0.6, ease: 'in' }, knife: { delay: 0.25, span: 0.6, ease: 'in' } },
  },
}));

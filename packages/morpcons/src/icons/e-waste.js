/** @mc-source  E-Waste: idle ↔ recycled — the cracked phone shrinks and two circling recycle arrows draw around it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, arcHead, poly, rect } from '../shapes.js';

const arrows = {
  a1: { d: arc(12, 12, 9, 200, 330) + ' ' + arcHead(12, 12, 9, 330, 2.6) },
  a2: { d: arc(12, 12, 9, 20, 150) + ' ' + arcHead(12, 12, 9, 150, 2.6) },
};
for (const a of Object.values(arrows)) Object.assign(a, { origin: [12, 12], draw: 0, opacity: 0, rotate: -40, recycled: { draw: 1, opacity: 1, rotate: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'e-waste',
  title: 'E-Waste',
  category: 'ecology',
  tier: 'paid',
  tags: ['ewaste', 'electronics', 'recycle', 'device', 'disposal'],
  states: ['idle', 'recycled'],
  duration: 680,
  parts: {
    phone: { d: rect(6.5, 2, 11, 20, 2.5), origin: [12, 12], recycled: { scale: 0.48 } },
    crack: { d: poly([9.5, 7], [12.5, 10.5], [10.8, 12.5], [14.5, 17]), origin: [12, 12], recycled: { scale: 0.48 } },
    ...arrows,
  },
  timing: {
    phone: { span: 0.6, ease: 'inOut' }, crack: { span: 0.6, ease: 'inOut' },
    a1: { delay: 0.35, span: 0.65, ease: 'out' }, a2: { delay: 0.35, span: 0.65, ease: 'out' },
  },
  transitions: { 'recycled>idle': { a1: { delay: 0, span: 0.45 }, a2: { delay: 0, span: 0.45 }, phone: { delay: 0.3, span: 0.7 }, crack: { delay: 0.3, span: 0.7 } } },
}));

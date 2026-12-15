/** @mc-source  Hotfix: idle → patched — a bandage slides in diagonally over the cracked code and the crack fades under it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const band = rect(5.5, 9.5, 13, 5, 2.5);
const away = { x: 8, y: 8, opacity: 0 };

export default registerMorpCon(defineMorpCon({
  name: 'hotfix',
  title: 'Hotfix',
  category: 'developer',
  tier: 'paid',
  tags: ['hotfix', 'patch', 'quick fix', 'repair', 'urgent', 'fix'],
  states: ['idle', 'patched'],
  duration: 560,
  parts: {
    cover: { role: 'mask', d: band, fill: 1, maskWidth: 2, rotate: 45, ...away, patched: { x: 0, y: 0, opacity: 1 } },
    left: { d: poly([7, 7], [2.5, 12], [7, 17]), mask: 'cover' },
    right: { d: poly([17, 7], [21.5, 12], [17, 17]), mask: 'cover' },
    crack: { d: poly([13.5, 5.5], [10.5, 11], [13.5, 13], [10.5, 18.5]), mask: 'cover', patched: { opacity: 0 } },
    band: { d: band, rotate: 45, ...away, patched: { x: 0, y: 0, opacity: 1 } },
    pad: { d: rect(10.25, 10.5, 3.5, 3, 0.5), fill: 1, rotate: 45, ...away, patched: { x: 0, y: 0, opacity: 1 } },
  },
  transitions: {
    'idle>patched': { cover: { span: 0.7, ease: 'out' }, band: { span: 0.7, ease: 'out' }, pad: { span: 0.7, ease: 'out' }, crack: { span: 0.5 } },
    'patched>idle': { crack: { span: 0.5 }, cover: { delay: 0.2, span: 0.8, ease: 'in' }, band: { delay: 0.2, span: 0.8, ease: 'in' }, pad: { delay: 0.2, span: 0.8, ease: 'in' } },
  },
}));

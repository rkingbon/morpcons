/** @mc-source  Security Patch: vulnerable ↔ patched — a bandage strip slides in diagonally and covers the crack in the shield. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const SHIELD = 'M 12 2.5 L 19.5 5.5 L 19.5 12 C 19.5 16.8 15.8 19.9 12 21.5 C 8.2 19.9 4.5 16.8 4.5 12 L 4.5 5.5 Z';
const O = [12, 12];
const strip = { origin: O, rotate: -45, x: 8, y: -8, opacity: 0, patched: { x: 0, y: 0, opacity: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'security-patch',
  title: 'Security Patch',
  category: 'privacy',
  tier: 'paid',
  tags: ['security patch', 'update', 'vulnerability', 'fix', 'hotfix', 'cve'],
  states: ['vulnerable', 'patched'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: rect(4.5, 9, 15, 6, 3), fill: 1, maskWidth: 2.4, ...strip },
    shield: { d: SHIELD, mask: 'm' },
    crack: { d: poly([12.5, 5.5], [10.5, 9.5], [13.5, 12], [11, 16.5]), mask: 'm' },
    band: { d: rect(4.5, 9, 15, 6, 3), ...strip },
    pad: { d: line(10.3, 9.5, 10.3, 14.5) + ' ' + line(13.7, 9.5, 13.7, 14.5), ...strip },
  },
  timing: { m: { span: 0.7, ease: 'out' }, band: { span: 0.7, ease: 'out' }, pad: { span: 0.7, ease: 'out' } },
  transitions: { 'vulnerable>patched': { shield: { delay: 0.6, span: 0.4, pop: 0.06 } } },
}));

/** @mc-source  Mannequin: bare ↔ dressed — a short-sleeved top drops over the torso form on its stand. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

const TOP = 'M 9.5 5.5 L 4.5 7.5 L 3.5 11 L 6.5 11.8 L 7.5 10 L 7.5 16.5 L 16.5 16.5 L 16.5 10 L 17.5 11.8 L 20.5 11 L 19.5 7.5 L 14.5 5.5 Q 12 7.5 9.5 5.5 Z';
const drop = { opacity: 0, y: -6, dressed: { opacity: 1, y: 0 } };

export default registerMorpCon(defineMorpCon({
  name: 'mannequin',
  title: 'Mannequin',
  category: 'retail',
  tier: 'paid',
  tags: ['mannequin', 'fashion', 'display', 'outfit', 'boutique'],
  states: ['bare', 'dressed'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: TOP, fill: 1, maskWidth: 2.4, ...drop },
    neck: { d: line(12, 2.5, 12, 5.2), mask: 'm' },
    torso: { d: 'M 7.5 5.5 Q 12 4.5 16.5 5.5 Q 17.5 9 15 11 Q 17 13.5 16.5 16.5 L 7.5 16.5 Q 7 13.5 9 11 Q 6.5 9 7.5 5.5 Z', mask: 'm' },
    stand: { d: line(12, 16.5, 12, 21) + ' ' + line(8, 21, 16, 21) },
    top: { d: TOP, ...drop },
  },
  timing: { m: { span: 0.6, ease: 'outBack' }, top: { span: 0.6, ease: 'outBack' } },
  transitions: { 'dressed>bare': { m: { span: 0.5, ease: 'inOut' }, top: { span: 0.5, ease: 'inOut' } } },
}));

/** @mc-source  Confidential: open ↔ sealed — the folder's front panel swings shut and a diagonal stamp bar thumps across it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon, rect } from '../shapes.js';

const C = [12, 15];
const BAND = rect(4, 12.5, 16, 5, 1);
const stamp = { origin: C, rotate: -18, opacity: 0, scale: 1.6, sealed: { opacity: 1, scale: 1 } };
const back = (x, y) => `M 2 20 L 2 5 Q 2 4 3 4 L 8.5 4 L 10.5 6 L ${x - 1} 6 Q ${x} 6 ${x} 7 L ${x} ${y}`;

export default registerMorpCon(defineMorpCon({
  name: 'confidential',
  title: 'Confidential',
  category: 'privacy',
  tier: 'paid',
  tags: ['confidential', 'classified', 'secret', 'nda', 'sensitive', 'folder'],
  states: ['open', 'sealed'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: BAND, fill: 1, maskWidth: 2.4, ...stamp },
    back: { d: back(19.5, 11), mask: 'm', sealed: { d: back(22, 9) } },
    front: {
      d: polygon([2, 20], [5.5, 11], [22, 11], [18.5, 20]),
      mask: 'm',
      sealed: { d: polygon([2, 20], [2, 9], [22, 9], [22, 20]) },
    },
    band: { d: BAND, ...stamp },
    text: { d: line(8, 15, 16, 15), ...stamp },
  },
  transitions: {
    'open>sealed': {
      back: { span: 0.5 },
      front: { span: 0.5 },
      m: { delay: 0.45, span: 0.55, ease: 'in' },
      band: { delay: 0.45, span: 0.55, ease: 'in', pop: 0.15 },
      text: { delay: 0.45, span: 0.55, ease: 'in', pop: 0.15 },
    },
    'sealed>open': {
      m: { span: 0.4, ease: 'out' },
      band: { span: 0.4, ease: 'out' },
      text: { span: 0.4, ease: 'out' },
      back: { delay: 0.3, span: 0.7 },
      front: { delay: 0.3, span: 0.7 },
    },
  },
}));

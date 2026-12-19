/** @mc-source  Window Snap: idle ↔ snapped — a small floating window slides into the top-left zone of the four-way split screen and fills it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const FLOAT = rect(11, 10, 8, 7, 1.5);
const ZONE = rect(5.2, 6.2, 4.6, 3.6, 1);

export default registerMorpCon(defineMorpCon({
  name: 'window-snap',
  title: 'Window Snap',
  category: 'layout',
  tier: 'paid',
  tags: ['snap', 'window', 'tile', 'split screen', 'arrange', 'zones'],
  states: ['idle', 'snapped'],
  duration: 620,
  parts: {
    m: { role: 'mask', d: FLOAT, fill: 1, maskWidth: 2, snapped: { d: ZONE } },
    frame: { d: rect(3, 4, 18, 16, 2) },
    split: { d: `${line(12, 4, 12, 20)} ${line(3, 12, 21, 12)}`, opacity: 0.45, mask: 'm' },
    win: { d: FLOAT, snapped: { d: ZONE, fill: 1 } },
  },
  timing: {
    m: { span: 0.75, ease: 'inOut' },
    win: { span: 0.75, ease: 'inOut' },
  },
}));

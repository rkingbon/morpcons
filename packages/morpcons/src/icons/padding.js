/** @mc-source  Padding: none ↔ padded — the content box shrinks in from its frame, leaving an even shaded padding band on all sides. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { rect } from '../shapes.js';

const FULL = rect(6, 6, 12, 12, 1.2);
const SMALL = rect(9, 9, 6, 6, 1);

export default registerMorpCon(defineMorpCon({
  name: 'padding',
  title: 'Padding',
  category: 'layout',
  tier: 'paid',
  tags: ['padding', 'margin', 'spacing', 'inset', 'box model', 'gap'],
  states: ['none', 'padded'],
  duration: 600,
  parts: {
    m: { role: 'mask', d: FULL, fill: 1, maskWidth: 1, padded: { d: SMALL } },
    frame: { d: rect(3, 3, 18, 18, 2.5), fill: 0.3, mask: 'm' },
    inner: { d: FULL, padded: { d: SMALL } },
  },
  timing: {
    m: { span: 0.8, ease: 'outBack' },
    inner: { span: 0.8, ease: 'outBack' },
  },
}));

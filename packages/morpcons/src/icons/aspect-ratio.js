/** @mc-source  Aspect Ratio: square ↔ wide — the frame stretches sideways from 1:1 into a widescreen rectangle, its corner marks following. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, rect } from '../shapes.js';

const SQ = [6, 6, 12, 12];
const WD = [2.5, 6.6, 19, 10.8];
const tl = ([x, y]) => poly([x + 3, y + 6], [x + 3, y + 3], [x + 6, y + 3]);
const br = ([x, y, w, h]) => poly([x + w - 3, y + h - 6], [x + w - 3, y + h - 3], [x + w - 6, y + h - 3]);

export default registerMorpCon(defineMorpCon({
  name: 'aspect-ratio',
  title: 'Aspect Ratio',
  category: 'geometry',
  tier: 'paid',
  tags: ['aspect ratio', '16:9', 'frame', 'proportion', 'resize'],
  states: ['square', 'wide'],
  duration: 620,
  parts: {
    frame: { d: rect(...SQ, 2), wide: { d: rect(...WD, 2) } },
    tl: { d: tl(SQ), wide: { d: tl(WD) } },
    br: { d: br(SQ), wide: { d: br(WD) } },
  },
  timing: {
    frame: { span: 0.8, ease: 'outBack' },
    tl: { delay: 0.1, span: 0.8, ease: 'outBack' },
    br: { delay: 0.1, span: 0.8, ease: 'outBack' },
  },
}));

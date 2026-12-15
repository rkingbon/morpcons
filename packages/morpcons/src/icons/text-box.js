/** @mc-source  Text Box: empty ↔ filled — the dashed frame's dashes stretch until it is solid while the T steps into the corner and text lines fill in beside it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line } from '../shapes.js';

// a square frame 3..21 as 4 dashes per side; `len` is each dash's length (4.5 = solid)
const LO = 3;
const HI = 21;
const STEP = (HI - LO) / 4;
function frame(len) {
  const segs = [];
  for (let i = 0; i < 4; i++) {
    const a = LO + i * STEP + (STEP - len) / 2;
    const b = a + len;
    segs.push(line(a, LO, b, LO), line(HI, a, HI, b), line(HI - (a - LO), HI, HI - (b - LO), HI), line(LO, HI - (a - LO), LO, HI - (b - LO)));
  }
  return segs.join(' ');
}

export default registerMorpCon(defineMorpCon({
  name: 'text-box',
  title: 'Text Box',
  category: 'text',
  tier: 'paid',
  tags: ['text box', 'text frame', 'textbox', 'insert text', 'type tool', 'area'],
  states: ['empty', 'filled'],
  duration: 660,
  parts: {
    frame: { d: frame(1.2), filled: { d: frame(STEP) } },
    tBar: { d: line(8, 8, 16, 8), filled: { d: line(6.5, 7.5, 11, 7.5) } },
    tStem: { d: line(12, 8, 12, 16.5), filled: { d: line(8.75, 7.5, 8.75, 12.5) } },
    l1: { d: line(14, 7.5, 17.5, 7.5), draw: 0, filled: { draw: 1 } },
    l2: { d: line(14, 11.5, 17.5, 11.5), draw: 0, filled: { draw: 1 } },
    l3: { d: line(6.5, 16, 17.5, 16), draw: 0, filled: { draw: 1 } },
  },
  transitions: {
    'empty>filled': {
      frame: { span: 0.55, ease: 'out' },
      tBar: { span: 0.55, ease: 'outBack' }, tStem: { span: 0.55, ease: 'outBack' },
      l1: { delay: 0.4, span: 0.35, ease: 'out' },
      l2: { delay: 0.5, span: 0.35, ease: 'out' },
      l3: { delay: 0.6, span: 0.4, ease: 'out' },
    },
    'filled>empty': {
      l1: { span: 0.3 }, l2: { span: 0.3 }, l3: { span: 0.3 },
      tBar: { delay: 0.25, span: 0.6, ease: 'outBack' }, tStem: { delay: 0.25, span: 0.6, ease: 'outBack' },
      frame: { delay: 0.3, span: 0.6, ease: 'in' },
    },
  },
}));

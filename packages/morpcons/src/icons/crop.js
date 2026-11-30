/** @mc-source  Crop idle ↔ cropping — both crop marks slide inward to tighten the frame. */
import { defineMorpCon, registerMorpCon } from '../core.js';

// Corner mark: a long arm, a rounded corner, a short arm.
const markA = (x0, y0, cx, cy, x1) => `M ${x0} ${y0} L ${cx} ${cy - 2} Q ${cx} ${cy} ${cx + 2} ${cy} L ${x1} ${cy}`;
const markB = (x0, y0, cx, cy, x1) => `M ${x0} ${y0} L ${cx} ${cy + 2} Q ${cx} ${cy} ${cx - 2} ${cy} L ${x1} ${cy}`;

export default registerMorpCon(defineMorpCon({
  name: 'crop',
  title: 'Crop',
  category: 'creative',
  tier: 'paid',
  tags: ['crop', 'trim', 'cut', 'resize', 'image', 'frame', 'edit', 'cropping'],
  states: ['idle', 'cropping'],
  duration: 460,
  parts: {
    a: { d: markA(6, 2, 6, 18, 22), cropping: { d: markA(8.5, 4.5, 8.5, 15.5, 19.5) } },
    b: { d: markB(18, 22, 18, 6, 2), cropping: { d: markB(15.5, 19.5, 15.5, 8.5, 4.5) } },
  },
  timing: {
    a: { ease: 'outBack' },
    b: { delay: 0.08, span: 0.92, ease: 'outBack' },
  },
}));

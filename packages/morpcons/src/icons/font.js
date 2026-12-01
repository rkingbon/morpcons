/** @mc-source  Font: serif ↔ sans — the Aa drops its serifs, which tuck back into the feet, and the a's tail straightens. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, poly } from '../shapes.js';

const serif = (cx) => ({ d: line(cx - 1.2, 20, cx + 1.2, 20), sans: { d: line(cx, 20, cx, 20), opacity: 0 } });

export default registerMorpCon(defineMorpCon({
  name: 'font',
  title: 'Font',
  category: 'type',
  tier: 'free',
  tags: ['font', 'typeface', 'typography', 'family', 'serif', 'sans'],
  states: ['serif', 'sans'],
  duration: 480,
  parts: {
    legs: { d: poly([3.3, 20], [7.3, 4], [11.3, 20]), sans: { d: poly([3, 20], [7.3, 4], [11.6, 20]) } },
    bar: { d: line(4.7, 14.5, 9.9, 14.5), sans: { d: line(4.5, 14.5, 10.1, 14.5) } },
    serifL: serif(3.3),
    serifR: serif(11.3),
    apex: { d: line(5.5, 4, 7.3, 4), sans: { d: line(7.3, 4, 7.3, 4), opacity: 0 } },
    bowl: { d: circle(18, 17.2, 2.8), sans: { d: circle(18, 17.2, 2.8) } },
    stem: { d: poly([20.8, 14.4], [20.8, 19], [21.8, 20]), sans: { d: poly([20.8, 14.4], [20.8, 19.5], [20.8, 20]) } },
  },
  timing: {
    serifL: { span: 0.7 },
    serifR: { span: 0.7 },
    apex: { span: 0.7 },
    legs: { delay: 0.2, span: 0.8 },
    bar: { delay: 0.2, span: 0.8 },
    stem: { delay: 0.25, span: 0.75 },
  },
  transitions: {
    'sans>serif': {
      serifL: { delay: 0.3, span: 0.7, ease: 'outBack' },
      serifR: { delay: 0.3, span: 0.7, ease: 'outBack' },
      apex: { delay: 0.3, span: 0.7, ease: 'outBack' },
      legs: { span: 0.8 },
      bar: { span: 0.8 },
      stem: { span: 0.75 },
    },
  },
}));

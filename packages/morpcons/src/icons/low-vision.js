/** @mc-source  Low Vision: blurred ↔ sharp — a doubled, ghosted eye slides together into one crisp eye. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

// Almond eye between x0 and x1 (centre y 12, half-height h).
const eye = (x0, x1, h) => {
  const w = x1 - x0, m = (x0 + x1) / 2;
  const c1 = x0 + w * 0.12, c2 = x0 + w * 0.3;
  const c3 = x1 - w * 0.3, c4 = x1 - w * 0.12;
  return `M ${x0} 12 C ${c1} ${12 - h * 0.66} ${c2} ${12 - h} ${m} ${12 - h} C ${c3} ${12 - h} ${c4} ${12 - h * 0.66} ${x1} 12 ` +
    `C ${c4} ${12 + h * 0.66} ${c3} ${12 + h} ${m} ${12 + h} C ${c2} ${12 + h} ${c1} ${12 + h * 0.66} ${x0} 12 Z`;
};
const narrow = eye(4.5, 19.5, 6.2);
const full = eye(2.5, 21.5, 7);

export default registerMorpCon(defineMorpCon({
  name: 'low-vision',
  title: 'Low Vision',
  category: 'inclusive',
  tier: 'paid',
  tags: ['low vision', 'vision', 'blur', 'sight', 'visual impairment', 'sharpen'],
  states: ['blurred', 'sharp'],
  duration: 520,
  parts: {
    ghost: { d: narrow, x: 2, opacity: 0.4, sharp: { d: full, x: 0, opacity: 0 } },
    ghostPupil: { d: circle(12, 12, 2.6), x: 2, opacity: 0.4, sharp: { d: circle(12, 12, 3), x: 0, opacity: 0 } },
    outline: { d: narrow, x: -2, sharp: { d: full, x: 0 } },
    pupil: { d: circle(12, 12, 2.6), x: -2, sharp: { d: circle(12, 12, 3), x: 0 } },
  },
  timing: {
    ghost: { ease: 'out' }, ghostPupil: { ease: 'out' },
  },
  transitions: {
    'blurred>sharp': {
      outline: { ease: 'outBack', pop: 0.06 }, pupil: { ease: 'outBack', pop: 0.1 },
      ghost: { span: 0.8, ease: 'out' }, ghostPupil: { span: 0.8, ease: 'out' },
    },
  },
}));

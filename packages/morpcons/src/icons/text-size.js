/** @mc-source  Text size: small ↔ large — a lone small "A" grows big and steps aside as a little companion pops in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// "A" with apex (ax, ay), baseline `base`, half-slope s (x per y), crossbar at y = bar.
const glyph = (ax, ay, s, bar, base = 20) => {
  const h = base - ay;
  const dx = (bar - ay) * s;
  return { legs: poly([ax - h * s, base], [ax, ay], [ax + h * s, base]), bar: line(ax - dx, bar, ax + dx, bar) };
};
// small: one modest "A" alone in the middle; large: a big "A" with a little one beside it
const bigS = glyph(12, 7.5, 0.36, 13.6, 16.5);
const bigL = glyph(8.5, 4, 0.344, 14.5);
const smL = glyph(18.5, 13.5, 0.33, 17.4);
const SM = [18.5, 20];

export default registerMorpCon(defineMorpCon({
  name: 'text-size',
  title: 'Text Size',
  category: 'inclusive',
  tier: 'paid',
  tags: ['text size', 'font size', 'typography', 'zoom', 'scale', 'accessibility', 'small', 'large'],
  states: ['small', 'large'],
  duration: 520,
  parts: {
    legs: { d: bigS.legs, large: { d: bigL.legs } },
    bar: { d: bigS.bar, large: { d: bigL.bar } },
    smLegs: { d: smL.legs, origin: SM, scale: 0, opacity: 0, large: { scale: 1, opacity: 1 } },
    smBar: { d: smL.bar, origin: SM, scale: 0, opacity: 0, large: { scale: 1, opacity: 1 } },
  },
  timing: {
    legs: { ease: 'outBack' },
    bar: { ease: 'outBack' },
    smLegs: { delay: 0.3, span: 0.7, ease: 'outBack' },
    smBar: { delay: 0.3, span: 0.7, ease: 'outBack' },
  },
  transitions: {
    'large>small': {
      smLegs: { span: 0.4, ease: 'in' },
      smBar: { span: 0.4, ease: 'in' },
      legs: { delay: 0.15, span: 0.85, ease: 'inOut' },
      bar: { delay: 0.15, span: 0.85, ease: 'inOut' },
    },
  },
}));

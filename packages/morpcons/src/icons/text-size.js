/** @mc-source  Text size: small ↔ large — the main "A" grows while its little companion shrinks. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly } from '../shapes.js';

// "A" with apex (ax, ay), baseline 20, half-slope s (x per y), crossbar at y = bar.
const glyph = (ax, ay, s, bar) => {
  const h = 20 - ay;
  const dx = (bar - ay) * s;
  return { legs: poly([ax - h * s, 20], [ax, ay], [ax + h * s, 20]), bar: line(ax - dx, bar, ax + dx, bar) };
};
const bigS = glyph(7.5, 10, 0.35, 16.4);
const bigL = glyph(8.5, 4, 0.344, 14.5);
const smS = glyph(17.5, 12.5, 0.35, 17.2);
const smL = glyph(18.5, 14.5, 0.35, 18);

export default registerMorpCon(defineMorpCon({
  name: 'text-size',
  title: 'Text Size',
  category: 'theme',
  tier: 'paid',
  tags: ['text size', 'font size', 'typography', 'zoom', 'scale', 'accessibility', 'small', 'large'],
  states: ['small', 'large'],
  duration: 520,
  parts: {
    legs: { d: bigS.legs, large: { d: bigL.legs } },
    bar: { d: bigS.bar, large: { d: bigL.bar } },
    smLegs: { d: smS.legs, large: { d: smL.legs } },
    smBar: { d: smS.bar, large: { d: smL.bar } },
  },
  timing: {
    legs: { ease: 'outBack' },
    bar: { ease: 'outBack' },
    smLegs: { delay: 0.05, span: 0.8 },
    smBar: { delay: 0.05, span: 0.8 },
  },
}));

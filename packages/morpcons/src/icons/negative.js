/** @mc-source  Negative: negative ↔ positive — the dark tones wipe away across the film frame and the light sun turns solid. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line, rect } from '../shapes.js';

const SUN = [12, 12];
const holes = {};
[5, 9.67, 14.33, 19].forEach((x, i) => {
  holes[`t${i}`] = { d: line(x - 0.6, 5.75, x + 0.6, 5.75) };
  holes[`b${i}`] = { d: line(x - 0.6, 18.25, x + 0.6, 18.25) };
});
const wipe = { span: 0.8, ease: 'inOut' };

export default registerMorpCon(defineMorpCon({
  name: 'negative',
  title: 'Negative',
  category: 'camera',
  tier: 'paid',
  tags: ['negative', 'film', 'invert', 'analog'],
  states: ['negative', 'positive'],
  duration: 700,
  parts: {
    m: { role: 'mask', d: circle(SUN[0], SUN[1], 1.6), fill: 1, maskWidth: 1 },
    dark: { d: rect(4, 9.5, 16, 5, 0), fill: 1, mask: 'm', positive: { d: rect(20, 9.5, 0, 5, 0), opacity: 0 } },
    frame: { d: rect(2, 3.5, 20, 17, 1.5) },
    top: { d: line(2, 8, 22, 8) },
    bot: { d: line(2, 16, 22, 16) },
    sun: { d: circle(SUN[0], SUN[1], 1.6), fill: 1, origin: SUN, opacity: 0, scale: 0.5, positive: { opacity: 1, scale: 1 } },
    ...holes,
  },
  timing: { dark: wipe, sun: { delay: 0.35, span: 0.6, ease: 'outBack' } },
  transitions: { 'positive>negative': { sun: { delay: 0, span: 0.4, ease: 'inOut' }, dark: { delay: 0.1, span: 0.8 } } },
}));

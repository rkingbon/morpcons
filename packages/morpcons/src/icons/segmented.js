/** @mc-source  Segmented Control: left ↔ right — the filled highlight slides along the pill from the left half to the right half. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'segmented',
  title: 'Segmented Control',
  category: 'layout',
  tier: 'paid',
  tags: ['segmented control', 'toggle group', 'switch', 'options', 'tabs', 'pill'],
  states: ['left', 'right'],
  duration: 460,
  parts: {
    pill: { d: rect(2.5, 6.5, 19, 11, 3.5) },
    labels: { d: `${line(6.5, 12, 9.5, 12)} ${line(14.5, 12, 17.5, 12)}` },
    thumb: { d: rect(5, 9.5, 6, 5, 1.2), fill: 1, right: { d: rect(13, 9.5, 6, 5, 1.2) } },
  },
  timing: { thumb: { ease: 'inOut' } },
}));

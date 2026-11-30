/** @mc-source  Captions off ↔ on — the slash withdraws and the box fills, leaving the caption lines cut out. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const slash = line(3.5, 3.5, 20.5, 20.5);
const box = rect(3, 5, 18, 14, 2.5);
const rows = [
  [7, 11, 9, 11],
  [12.5, 11, 17, 11],
  [7, 15, 11, 15],
  [14.5, 15, 17, 15],
];

const lines = {};
rows.forEach((r, i) => {
  lines[`l${i}`] = { d: line(...r), mask: 'gap', on: { opacity: 0 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'captions',
  title: 'Captions',
  category: 'inclusive',
  tier: 'paid',
  tags: ['captions', 'subtitles', 'cc', 'closed captions', 'transcript', 'accessibility', 'on', 'off'],
  states: ['off', 'on'],
  duration: 520,
  parts: {
    gap: { role: 'mask', d: slash, maskWidth: 2.6, draw: 1, on: { draw: 0 } },
    cuts: { role: 'mask', d: rows.map((r) => line(...r)).join(' ') },
    frame: { d: box, mask: 'gap' },
    plate: { d: box, mask: 'cuts', opacity: 0, on: { opacity: 1, fill: 1 } },
    ...lines,
    slash: { d: slash, draw: 1, on: { draw: 0 } },
  },
  timing: { slash: { ease: 'out' }, gap: { ease: 'out' } },
  transitions: {
    'off>on': {
      slash: { span: 0.45 },
      gap: { span: 0.45 },
      plate: { delay: 0.3, span: 0.7, ease: 'out', pop: 0.08 },
      ...Object.fromEntries(Object.keys(lines).map((k) => [k, { delay: 0.3, span: 0.7 }])),
    },
    'on>off': {
      plate: { span: 0.5 },
      ...Object.fromEntries(Object.keys(lines).map((k) => [k, { span: 0.5 }])),
      slash: { delay: 0.35, span: 0.65 },
      gap: { delay: 0.35, span: 0.65 },
    },
  },
}));

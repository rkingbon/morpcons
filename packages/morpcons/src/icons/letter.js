/** @mc-source  Letter: folded ↔ unfolded — a tri-folded sheet opens out into a full page of lines. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const LINES = [[6.5, 16], [10, 16], [13.5, 16], [17, 12.5]];

const parts = {
  page: { d: rect(3, 8, 18, 9, 1.5), unfolded: { d: rect(5, 2, 14, 20, 1.5) } },
  crease: { d: 'M 3 11.5 L 12 13 L 21 11.5', unfolded: { d: 'M 5 8.7 L 12 8.7 L 19 8.7', opacity: 0.3 } },
  crease2: { d: line(5, 15.3, 19, 15.3), opacity: 0, unfolded: { opacity: 0.3 } },
};
LINES.forEach(([y, x2], i) => {
  parts[`l${i}`] = { d: line(8, 12.5, x2, 12.5), draw: 0, opacity: 0, unfolded: { d: line(8, y, x2, y), draw: 1, opacity: 1 } };
});

export default registerMorpCon(defineMorpCon({
  name: 'letter',
  title: 'Letter',
  category: 'inbox',
  tier: 'paid',
  tags: ['letter', 'paper', 'correspondence', 'mail', 'note', 'document'],
  states: ['folded', 'unfolded'],
  duration: 620,
  parts,
  timing: {
    page: { span: 0.6, ease: 'outBack' },
    crease: { span: 0.6 },
    crease2: { delay: 0.3, span: 0.4 },
    ...Object.fromEntries(LINES.map((_, i) => [`l${i}`, { delay: 0.4 + i * 0.07, span: 0.39, ease: 'out' }])),
  },
}));

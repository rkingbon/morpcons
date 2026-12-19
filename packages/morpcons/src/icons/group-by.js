/** @mc-source  Group By: flat ↔ grouped — a second header bar slides in mid-list, pushing the last row down into its own cluster. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, rect } from '../shapes.js';

const head = (y) => rect(3, y - 1, 8, 2, 1);
const row = (y) => line(7, y, 21, y);

export default registerMorpCon(defineMorpCon({
  name: 'group-by',
  title: 'Group By',
  category: 'layout',
  tier: 'paid',
  tags: ['group by', 'grouping', 'sections', 'categorize', 'table', 'list'],
  states: ['flat', 'grouped'],
  duration: 560,
  parts: {
    h1: { d: head(4), fill: 1 },
    r1: { d: row(8.5), grouped: { d: row(8) } },
    r2: { d: row(13), grouped: { d: row(11.5) } },
    r3: { d: row(17.5), grouped: { d: row(20) } },
    h2: { d: head(17.5), fill: 1, opacity: 0, scale: 0.4, origin: [3, 16], grouped: { d: head(16), opacity: 1, scale: 1 } },
  },
  transitions: {
    'flat>grouped': { r1: { span: 0.6 }, r2: { span: 0.6 }, r3: { span: 0.6, ease: 'outBack' }, h2: { delay: 0.3, span: 0.7, ease: 'outBack' } },
    'grouped>flat': { h2: { span: 0.45 }, r1: { delay: 0.3, span: 0.7 }, r2: { delay: 0.3, span: 0.7 }, r3: { delay: 0.3, span: 0.7 } },
  },
}));

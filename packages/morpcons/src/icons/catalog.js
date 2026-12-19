/** @mc-source  Catalog: closed ↔ open — the brochure cover swings open into a spread and its product grid spreads out across both pages. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { polygon, rect } from '../shapes.js';

const pair = (x, y1, y2, s) => rect(x, y1, s, s, 0.8) + ' ' + rect(x, y2, s, s, 0.8);

export default registerMorpCon(defineMorpCon({
  name: 'catalog',
  title: 'Catalog',
  category: 'retail',
  tier: 'paid',
  tags: ['catalog', 'brochure', 'products', 'collection', 'browse'],
  states: ['closed', 'open'],
  duration: 720,
  parts: {
    right: { d: polygon([6, 3], [18, 3], [18, 21], [6, 21]), open: { d: polygon([12, 5], [21.5, 4], [21.5, 19], [12, 20]) } },
    left: { d: polygon([18, 3], [6, 3], [6, 21], [18, 21]), opacity: 0, open: { d: polygon([12, 5], [2.5, 4], [2.5, 19], [12, 20]), opacity: 1 } },
    gridL: { d: pair(8.4, 7.5, 12.1, 3.2), open: { d: pair(5.4, 7, 12.4, 3.6) } },
    gridR: { d: pair(12.4, 7.5, 12.1, 3.2), open: { d: pair(15, 7, 12.4, 3.6) } },
  },
  timing: {
    left: { span: 0.75, ease: 'inOut' }, right: { span: 0.75, ease: 'inOut' },
    gridL: { delay: 0.2, span: 0.8, ease: 'outBack' }, gridR: { delay: 0.25, span: 0.75, ease: 'outBack' },
  },
  transitions: {
    'open>closed': { gridL: { delay: 0, span: 0.6, ease: 'inOut' }, gridR: { delay: 0, span: 0.6, ease: 'inOut' }, left: { delay: 0.2, span: 0.8 }, right: { delay: 0.2, span: 0.8 } },
  },
}));

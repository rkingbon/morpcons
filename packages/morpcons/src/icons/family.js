/** @mc-source  Family: couple ↔ family — the two adults step apart and a small child pops up between them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const head = (x) => circle(x, 5, 2.5);
const body = (x) => `M ${x - 3} 21 L ${x - 3} 13 A 3 3 0 0 1 ${x + 3} 13 L ${x + 3} 21`;
const pop = { origin: [12, 21], opacity: 0, scale: 0.2, family: { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'family',
  title: 'Family',
  category: 'people',
  tier: 'paid',
  tags: ['family', 'parents', 'household', 'kids', 'relatives', 'home'],
  states: ['couple', 'family'],
  duration: 680,
  parts: {
    headL: { d: head(8.2), family: { d: head(5) } },
    bodyL: { d: body(8.2), family: { d: body(5) } },
    headR: { d: head(15.8), family: { d: head(19) } },
    bodyR: { d: body(15.8), family: { d: body(19) } },
    headC: { d: circle(12, 12.2, 1.8), ...pop },
    bodyC: { d: 'M 10 21 L 10 18 A 2 2 0 0 1 14 18 L 14 21', ...pop },
  },
  timing: {
    headL: { span: 0.5 }, bodyL: { span: 0.5 }, headR: { span: 0.5 }, bodyR: { span: 0.5 },
    headC: { delay: 0.4, span: 0.6, ease: 'outBack' },
    bodyC: { delay: 0.35, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'family>couple': {
      headC: { delay: 0, span: 0.4, ease: 'in' }, bodyC: { delay: 0, span: 0.4, ease: 'in' },
      headL: { delay: 0.35, span: 0.65 }, bodyL: { delay: 0.35, span: 0.65 }, headR: { delay: 0.35, span: 0.65 }, bodyR: { delay: 0.35, span: 0.65 },
    },
  },
}));

/** @mc-source  Priority: low ↔ medium ↔ high — stacked up-chevrons fill in from one to three, each rising out of the one below. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const chev = (y) => poly([6, y + 5], [12, y], [18, y + 5]);
const hide = { opacity: 0, scale: 0.7 };

export default registerMorpCon(defineMorpCon({
  name: 'priority',
  title: 'Priority',
  category: 'alerts',
  tier: 'free',
  tags: ['priority', 'urgency', 'level', 'importance', 'triage', 'task'],
  states: ['low', 'medium', 'high'],
  duration: 560,
  parts: {
    c1: { d: chev(14), origin: [12, 16.5], y: -4.5, medium: { y: -2.25 }, high: { y: 0 } },
    c2: { d: chev(9.5), origin: [12, 12], ...hide, medium: { y: -2.25, opacity: 1, scale: 1 }, high: { y: 0, opacity: 1, scale: 1 } },
    c3: { d: chev(5), origin: [12, 7.5], y: 4.5, ...hide, medium: { y: 2.25, ...hide }, high: { y: 0, opacity: 1, scale: 1 } },
  },
  timing: {
    c1: { span: 0.6, ease: 'inOut' },
    c2: { delay: 0.1, span: 0.65, ease: 'outBack' },
    c3: { delay: 0.2, span: 0.65, ease: 'outBack' },
  },
}));

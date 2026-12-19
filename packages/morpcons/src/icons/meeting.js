/** @mc-source  Meeting: idle ↔ in-meeting — three people at a table lean in and a speech bubble pops up above them. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, line } from '../shapes.js';

const sh = (cx) => `M ${cx - 2.8} 15 A 2.8 2.8 0 0 1 ${cx + 2.8} 15`;
const BUB = 'M 9.5 2 L 14.5 2 A 1.5 1.5 0 0 1 16 3.5 A 1.5 1.5 0 0 1 14.5 5 L 12.8 5 L 12 6.2 L 11.2 5 L 9.5 5 A 1.5 1.5 0 0 1 8 3.5 A 1.5 1.5 0 0 1 9.5 2 Z';
const pop = { origin: [12, 5], opacity: 0, scale: 0.3, 'in-meeting': { opacity: 1, scale: 1 } };

export default registerMorpCon(defineMorpCon({
  name: 'meeting',
  title: 'Meeting',
  category: 'people',
  tier: 'paid',
  tags: ['meeting', 'team meeting', 'discussion', 'conference', 'huddle', 'collaboration'],
  states: ['idle', 'in-meeting'],
  duration: 620,
  parts: {
    headL: { d: circle(5, 9.5, 2.1), 'in-meeting': { d: circle(6.2, 10, 2.1) } },
    bodyL: { d: sh(5), 'in-meeting': { d: sh(5.6) } },
    headC: { d: circle(12, 9.5, 2.1), 'in-meeting': { d: circle(12, 10.3, 2.1) } },
    bodyC: { d: sh(12) },
    headR: { d: circle(19, 9.5, 2.1), 'in-meeting': { d: circle(17.8, 10, 2.1) } },
    bodyR: { d: sh(19), 'in-meeting': { d: sh(18.4) } },
    table: { d: `${line(2, 15, 22, 15)} ${line(5, 15, 5, 21)} ${line(19, 15, 19, 21)}` },
    bubble: { d: BUB, ...pop },
  },
  timing: {
    bubble: { delay: 0.4, span: 0.6, ease: 'outBack' },
  },
  transitions: {
    'in-meeting>idle': { bubble: { delay: 0, span: 0.4, ease: 'in' } },
  },
}));

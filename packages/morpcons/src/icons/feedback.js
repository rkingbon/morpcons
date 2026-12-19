/** @mc-source  Feedback: idle ↔ sent — the face in the speech bubble turns from neutral to a smile as the bubble hops up. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const BUBBLE = 'M 6 3 L 18 3 Q 21 3 21 6 L 21 13 Q 21 16 18 16 L 10.5 16 L 6 20 L 6 16 Q 3 16 3 13 L 3 6 Q 3 3 6 3 Z';
const all = { origin: [12, 12] };

export default registerMorpCon(defineMorpCon({
  name: 'feedback',
  title: 'Feedback',
  category: 'community',
  tier: 'paid',
  tags: ['feedback', 'suggestion', 'opinion', 'survey', 'comments', 'voice of customer'],
  states: ['idle', 'sent'],
  duration: 700,
  parts: {
    bubble: { d: BUBBLE, ...all },
    eyes: { d: `${circle(9.5, 8, 0.45)} ${circle(14.5, 8, 0.45)}`, fill: 1, ...all },
    mouth: { d: 'M 9 12 C 10.5 12 13.5 12 15 12', ...all, sent: { d: 'M 9 11 C 10.5 13.6 13.5 13.6 15 11' } },
  },
  timing: {
    bubble: { span: 1, hop: 2.5 }, eyes: { span: 1, hop: 2.5 },
    mouth: { span: 1, hop: 2.5 },
  },
}));

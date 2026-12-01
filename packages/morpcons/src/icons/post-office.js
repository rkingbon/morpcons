/** @mc-source  Post Office: closed ↔ open — the mail slot opens and the letter under the gable slides down into it. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, poly, rect } from '../shapes.js';

const env = (y) => rect(8.5, y, 7, 5, 0.6);
const flap = (y) => poly([8.8, y + 0.4], [12, y + 2.8], [15.2, y + 0.4]);

export default registerMorpCon(defineMorpCon({
  name: 'post-office',
  title: 'Post Office',
  category: 'architecture',
  tier: 'free',
  tags: ['post', 'office', 'mail', 'postal', 'letters', 'service'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    house: { d: 'M 4 21 L 4 10.5 L 12 4 L 20 10.5 L 20 21 Z' },
    slot: { d: line(9.5, 17.5, 14.5, 17.5), open: { d: line(7.5, 17.5, 16.5, 17.5) } },
    hide: { role: 'mask', d: rect(4, 18, 16, 5), fill: 1 },
    letter: { d: env(9.5), mask: 'hide', open: { d: env(14) } },
    flap: { d: flap(9.5), mask: 'hide', open: { d: flap(14) } },
  },
  transitions: {
    'closed>open': {
      slot: { span: 0.4, ease: 'out' },
      letter: { delay: 0.3, span: 0.7, ease: 'inOut' },
      flap: { delay: 0.3, span: 0.7, ease: 'inOut' },
    },
    'open>closed': {
      letter: { span: 0.65, ease: 'out' },
      flap: { span: 0.65, ease: 'out' },
      slot: { delay: 0.55, span: 0.45 },
    },
  },
}));

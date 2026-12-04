/** @mc-source  Theater: closed ↔ open — the stage curtains draw apart to both sides and a star shines on the stage. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, sparkle } from '../shapes.js';

const drape = (x0, x1) => `M ${x0} 6.5 L ${x1} 6.5 L ${x1} 20 Q ${(x0 + x1) / 2} 18 ${x0} 20 Z`;
const CURTAINS = ['curtL', 'curtR'];

export default registerMorpCon(defineMorpCon({
  name: 'theater',
  title: 'Theater',
  category: 'architecture',
  tier: 'paid',
  tags: ['theater', 'stage', 'curtain', 'show', 'venue'],
  states: ['closed', 'open'],
  duration: 620,
  parts: {
    rod: { d: line(3, 4, 21, 4) },
    curtL: { d: drape(4, 12), open: { d: drape(4, 7.5) } },
    curtR: { d: drape(12, 20), open: { d: drape(16.5, 20) } },
    foldL: { d: line(8, 10, 8, 16), open: { opacity: 0 } },
    foldR: { d: line(16, 10, 16, 16), open: { opacity: 0 } },
    star: { d: sparkle(12, 13.5, 3, 1), fill: 1, scale: 0, origin: [12, 13.5], open: { scale: 1 } },
  },
  transitions: {
    'closed>open': {
      ...Object.fromEntries(CURTAINS.map((k) => [k, { span: 0.7, ease: 'inOut' }])),
      foldL: { span: 0.3 },
      foldR: { span: 0.3 },
      star: { delay: 0.55, span: 0.45, ease: 'outBack' },
    },
    'open>closed': {
      star: { span: 0.3 },
      ...Object.fromEntries(CURTAINS.map((k) => [k, { delay: 0.15, span: 0.85, ease: 'inOut' }])),
      foldL: { delay: 0.7, span: 0.3 },
      foldR: { delay: 0.7, span: 0.3 },
    },
  },
}));

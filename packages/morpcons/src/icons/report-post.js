/** @mc-source  Report Post: idle ↔ reported — a small flag at the speech bubble's corner pops up, grows and fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { line, polygon } from '../shapes.js';

const F = [16, 21.5];
const FLAG = polygon([16, 12.5], [21.5, 12.5], [20, 15], [21.5, 17.5], [16, 17.5]);
const POLE = line(16, 21.5, 16, 12.5);
const pop = { origin: F, scale: 0.75, reported: { scale: 1 } };
const bubble = 'M 5 3 L 17 3 Q 19.5 3 19.5 5.5 L 19.5 11.5 Q 19.5 14 17 14 L 9 14 L 5 17.5 L 5 14 Q 2.5 14 2.5 11.5 L 2.5 5.5 Q 2.5 3 5 3 Z';

export default registerMorpCon(defineMorpCon({
  name: 'report-post',
  title: 'Report Post',
  category: 'community',
  tier: 'paid',
  tags: ['report', 'flag content', 'abuse', 'moderation', 'inappropriate', 'safety'],
  states: ['idle', 'reported'],
  duration: 640,
  parts: {
    m: { role: 'mask', d: `${FLAG} ${POLE}`, fill: 1, maskWidth: 2.6, ...pop },
    bubble: { d: bubble, mask: 'm' },
    text: { d: line(6.5, 8.5, 15.5, 8.5), mask: 'm' },
    pole: { d: POLE, ...pop },
    flag: { d: FLAG, ...pop, reported: { scale: 1, fill: 1 } },
  },
  timing: { m: { span: 0.6, ease: 'outBack' }, pole: { span: 0.6, ease: 'outBack' }, flag: { span: 0.6, ease: 'outBack' } },
}));

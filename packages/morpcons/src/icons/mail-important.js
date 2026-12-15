/** @mc-source  Important: normal ↔ important — the chevron marker beside the envelope fills in with a nudge forward. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly, polygon, rect } from '../shapes.js';

const MARK = polygon([13.5, 13], [19, 13], [22, 17], [19, 21], [13.5, 21], [16.5, 17]);

export default registerMorpCon(defineMorpCon({
  name: 'mail-important',
  title: 'Important',
  category: 'inbox',
  tier: 'paid',
  tags: ['important', 'priority', 'urgent', 'email', 'marker', 'flag'],
  states: ['normal', 'important'],
  duration: 480,
  parts: {
    m: { role: 'mask', d: MARK, fill: 1, maskWidth: 2.4, important: { x: 0.6 } },
    body: { d: rect(2, 4, 16, 13, 2), mask: 'm' },
    flap: { d: poly([2, 7], [10, 12], [18, 7]), mask: 'm' },
    mark: { d: MARK, origin: [17.5, 17], important: { fill: 1, x: 0.6 } },
  },
  timing: { mark: { ease: 'outBack', pop: 0.1 }, m: { ease: 'outBack' } },
}));

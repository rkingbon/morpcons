/** @mc-source  Search ↔ Close — the handle swings into an X while the lens winds away. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, line } from '../shapes.js';

export default registerMorpCon(defineMorpCon({
  name: 'search',
  title: 'Search',
  category: 'navigation',
  tier: 'free',
  tags: ['search', 'find', 'magnifier', 'lookup', 'close', 'clear', 'query'],
  states: ['idle', 'active'],
  duration: 480,
  parts: {
    lens: { d: arc(10.5, 10.5, 7, 45, 405), active: { d: arc(12, 12, 3, 225, 225), draw: 0, opacity: 0 } },
    handle: { d: line(15.5, 15.5, 20.5, 20.5), active: { d: line(18, 18, 6, 6) } },
    cross: { d: line(18, 6, 6, 18), draw: 0, active: { draw: 1 } },
  },
  transitions: {
    'idle>active': {
      lens: { span: 0.6 },
      handle: { delay: 0.1, span: 0.9, ease: 'outBack' },
      cross: { delay: 0.4, span: 0.6, ease: 'out' },
    },
    'active>idle': {
      cross: { span: 0.35 },
      handle: { delay: 0.1, span: 0.8, ease: 'outBack' },
      lens: { delay: 0.25, span: 0.75, ease: 'out' },
    },
  },
}));

/** @mc-source  Scenic Route: idle ↔ scenic — the winding road draws on up into the hills and a sparkle pops at the view. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { blob, sparkle } from '../shapes.js';

const open = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'scenic-route',
  title: 'Scenic Route',
  category: 'maps',
  tier: 'paid',
  tags: ['scenic', 'route', 'drive', 'view', 'road', 'trip'],
  states: ['idle', 'scenic'],
  duration: 620,
  parts: {
    hills: { d: open([[2.5, 13], [8, 7.5], [12.5, 10.5], [16.5, 8], [21.5, 12]]) },
    road: { d: open([[6, 21.5], [15.5, 18.5], [8.5, 15.5], [12.5, 10.5]]), draw: 0.7, scenic: { draw: 1 } },
    spark: { d: sparkle(19, 4, 2.6, 0.8), origin: [19, 4], fill: 1, opacity: 0, scale: 0, rotate: -45, scenic: { opacity: 1, scale: 1, rotate: 0 } },
  },
  transitions: {
    'idle>scenic': { road: { span: 0.6, ease: 'out' }, spark: { delay: 0.5, span: 0.5, ease: 'outBack' } },
    'scenic>idle': { spark: { span: 0.4 }, road: { delay: 0.2, span: 0.8 } },
  },
}));

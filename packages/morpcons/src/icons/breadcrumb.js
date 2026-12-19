/** @mc-source  Breadcrumb: collapsed ↔ expanded — the ellipsis between two chevrons fades as the chevrons part and three path steps draw in. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { poly } from '../shapes.js';

const chevs = (a, b) => `${poly([a, 9], [a + 2, 12], [a, 15])} ${poly([b, 9], [b + 2, 12], [b, 15])}`;
const dots = [9, 12, 15].map((x) => `M ${x} 12 L ${x} 12`).join(' ');

export default registerMorpCon(defineMorpCon({
  name: 'breadcrumb',
  title: 'Breadcrumb',
  category: 'layout',
  tier: 'paid',
  tags: ['breadcrumb', 'path', 'navigation', 'trail', 'hierarchy', 'location'],
  states: ['collapsed', 'expanded'],
  duration: 560,
  parts: {
    dots: { d: dots, origin: [12, 12], expanded: { opacity: 0, scale: 0.4 } },
    chevs: { d: chevs(4, 18), expanded: { d: chevs(7, 15) } },
    steps: { d: 'M 2.5 12 L 5 12 M 10.75 12 L 13.25 12 M 19 12 L 21.5 12', draw: 0, expanded: { draw: 1 } },
  },
  transitions: {
    'collapsed>expanded': { dots: { span: 0.45 }, chevs: { span: 0.8, ease: 'outBack' }, steps: { delay: 0.35, span: 0.65, ease: 'out' } },
    'expanded>collapsed': { steps: { span: 0.45 }, chevs: { span: 0.8, ease: 'outBack' }, dots: { delay: 0.4, span: 0.6, ease: 'outBack' } },
  },
}));

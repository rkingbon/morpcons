/** @mc-source  Settings idle ↔ active — the gear turns two teeth and its hub fills. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle, polar, polygon } from '../shapes.js';

// 8-tooth gear: each tooth = base corner, two tip corners, base corner.
const pts = [];
for (let i = 0; i < 8; i++) {
  const a = -90 + i * 45;
  pts.push(polar(12, 12, 7, a - 14), polar(12, 12, 9.6, a - 8), polar(12, 12, 9.6, a + 8), polar(12, 12, 7, a + 14));
}
const gear = polygon(...pts);

export default registerMorpCon(defineMorpCon({
  name: 'settings',
  title: 'Settings',
  category: 'workshop',
  tier: 'free',
  tags: ['settings', 'gear', 'cog', 'preferences', 'options', 'config', 'active', 'system'],
  states: ['idle', 'active'],
  duration: 600,
  parts: {
    gear: { d: gear, active: { rotate: 90 } },
    hub: { d: circle(12, 12, 3), active: { fill: 1, d: circle(12, 12, 3.2) } },
  },
  transitions: {
    'idle>active': { gear: { ease: 'outBack' }, hub: { delay: 0.3, span: 0.7, pop: 0.3, ease: 'out' } },
    'active>idle': { gear: { ease: 'outBack' }, hub: { span: 0.6 } },
  },
}));

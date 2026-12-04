/** @mc-source  Leash: unclipped ↔ clipped — the lead swings across, the clip's gate closes and it snaps onto the collar ring. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { arc, blob, circle, ellipsePts } from '../shapes.js';

const lead = (pts) => blob(pts, { closed: false });

export default registerMorpCon(defineMorpCon({
  name: 'leash',
  title: 'Leash',
  category: 'creatures',
  tier: 'paid',
  tags: ['leash', 'dog', 'walk', 'lead', 'collar', 'pet'],
  states: ['unclipped', 'clipped'],
  duration: 560,
  parts: {
    handle: { d: blob(ellipsePts(5.6, 5.6, 3.2, 2.8, 8, -135)) },
    ring: { d: circle(18.2, 17.6, 3.2) },
    lead: {
      d: lead([[8, 8], [8.6, 12.6], [9.8, 16], [11.6, 18.6]]),
      clipped: { d: lead([[8, 8], [10.4, 10.6], [12.8, 12.4], [15.2, 14.6]]) },
    },
    clip: {
      d: arc(12.8, 19.4, 1.9, -30, 240),
      clipped: { d: arc(15.8, 15.2, 1.9, -90, 270) },
    },
  },
  transitions: {
    'unclipped>clipped': {
      lead: { span: 0.75, ease: 'outBack' },
      clip: { span: 0.75, ease: 'outBack', pop: 0.2 },
    },
    'clipped>unclipped': {
      clip: { span: 0.7, ease: 'inOut' },
      lead: { span: 0.7, ease: 'inOut' },
    },
  },
  loops: {
    unclipped: (t) => ({ clip: { y: Math.sin(t / 380) * 0.5 } }),
  },
}));

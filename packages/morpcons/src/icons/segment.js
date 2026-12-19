/** @mc-source  Segment: all ↔ segmented — three dots split off from the crowd into a highlighted ring while the rest fade back. */
import { defineMorpCon, registerMorpCon } from '../core.js';
import { circle } from '../shapes.js';

const R = 0.35;
const dot = (from, to, pick) => ({
  d: circle(from[0], from[1], R),
  segmented: pick ? { d: circle(to[0], to[1], R) } : { d: circle(to[0], to[1], R), opacity: 0.4 },
});

export default registerMorpCon(defineMorpCon({
  name: 'segment',
  title: 'Segment',
  category: 'people',
  tier: 'paid',
  tags: ['segment', 'audience', 'cohort', 'targeting', 'filter users', 'marketing'],
  states: ['all', 'segmented'],
  duration: 680,
  parts: {
    ring: { d: circle(16.5, 12, 5.2), origin: [16.5, 12], opacity: 0, scale: 0.5, segmented: { opacity: 1, scale: 1 } },
    s1: dot([17.5, 12], [16.5, 12], true),
    s2: dot([14.75, 7.25], [16.5, 9], true),
    s3: dot([14.75, 16.75], [16.5, 15], true),
    o1: dot([12, 12], [8, 8.5]),
    o2: dot([9.25, 7.25], [4, 8.5]),
    o3: dot([6.5, 12], [4, 15.5]),
    o4: dot([9.25, 16.75], [8, 15.5]),
  },
  timing: {
    ring: { delay: 0.35, span: 0.65, ease: 'outBack' },
    s1: { span: 0.7, ease: 'inOut' }, s2: { span: 0.7, ease: 'inOut' }, s3: { span: 0.7, ease: 'inOut' },
    o1: { span: 0.7 }, o2: { span: 0.7 }, o3: { span: 0.7 }, o4: { span: 0.7 },
  },
}));
